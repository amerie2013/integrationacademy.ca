// LINALG1 chapter 3 worksheets — exam-level Level 3 problems with full matrix-form solutions (2026-12 upgrade).
// Two per topic replace two older Level 3 problems: matrix systems in X and Y, a combination with a quadratic
// condition, the 3×3 symmetric + skew-symmetric split, transpose-of-product chains, LU vs UL, matrices commuting with
// a diagonal one, columns recovered from sums of images, dependent columns in vector form, none/one/infinitely many
// with two parameters, a 3×4 system with its homogeneous part read off, 3×3 products both ways, the commutant of a 2×2
// matrix, (2I + N)ⁿ, and AᵀA vs AAᵀ. Every matrix shown is computed and checked; the data appear nowhere else.
import { S } from "./wkit.mjs";
import { am, steps, autoPlan } from "../bank/la.mjs";
import { svgT } from "./figT.mjs";
import { matPic } from "./fig3.mjs";
import { mul, T } from "../bank/gen3.mjs";
import { M, vt, info, red, mulv } from "../xk3.mjs";

const must = (ok, msg) => { if (!ok) throw new Error(`l3_3: ${msg}`); };
const same = (a, b) => a.length === b.length && a.every((x, i) => Math.abs(x - b[i]) < 1e-9);
const sameM = (A, B) => same(A.flat(), B.flat());
const lin = (cs, Ms) => Ms[0].map((r, i) => r.map((_, j) => Ms.reduce((s, X, k) => s + cs[k] * X[i][j], 0)));
const L3 = (q, ans, sol, fig) => ({ level: 3, space: 7, q, ans, sol, fig });
const cv = (x) => M(x.map((t) => [t]));
const aug = (A, b) => A.map((r, i) => [...r, ...(Array.isArray(b[0]) ? b[i] : [b[i]])]);
const augS = (A, b, intro, cols = A[0].length) => steps(aug(A, b), autoPlan(aug(A, b), { cols }), { intro }).steps;
const prodS = (A, x) => S`${M(A)}${cv(x)}=${cv(mulv(A, x))}`;
const MP = (A, label) => svgT(matPic(A, { label }), 4.4);
const I3 = [[1, 0, 0], [0, 1, 0], [0, 0, 1]];

// ================= 3.1 =================
const X1 = [[1, 0, 2], [-1, 1, 0]], Y1 = [[0, 2, -1], [2, -1, 1]], A1 = lin([1, 2], [X1, Y1]), B1 = lin([3, -1], [X1, Y1]);
must(sameM(A1, [[1, 4, 0], [3, -1, 2]]) && sameM(B1, [[3, -2, 7], [-5, 4, -1]]) && sameM(lin([1, 2], [A1, B1]), lin([7], [X1])), "3.1a");
const E2 = [[[1, 0], [0, 1]], [[0, 1], [1, 0]], [[1, 1], [0, 0]]];
const D2 = (h) => [[h, 1], [2, h * h - 1]];
must([2, -1].every((h) => sameM(lin([h + 1, 2, -1], E2), D2(h))) && [0, 1, 3].every((h) => h + 1 !== h * h - 1), "3.1b");

// ================= 3.2 =================
const A3 = [[2, 4, -1], [0, 1, 5], [3, -1, 2]], S3 = lin([0.5, 0.5], [A3, T(A3)]), K3 = lin([0.5, -0.5], [A3, T(A3)]);
must(sameM(S3, [[2, 2, 1], [2, 1, 2], [1, 2, 2]]) && sameM(K3, [[0, 2, -2], [-2, 0, 3], [2, -3, 0]]) && sameM(lin([1, 1], [S3, K3]), A3), "3.2a");
must(same(mulv(K3, [1, 2, 3]), [-2, 7, -4]) && [1, 2, 3].reduce((s, x, i) => s + x * [-2, 7, -4][i], 0) === 0, "3.2a skew");
const A4 = [[2, 0, 1], [1, -2, 3]], B4 = [[1, 3, -1], [0, 1, 2]];
must(mul(A4, T(B4))[0][1] === 2 && mul(T(A4), B4)[0][1] === 7 && mul(T(A4), B4)[1][0] === 0, "3.2b text");
must(sameM(mul(B4, T(A4)), T(mul(A4, T(B4)))) && !sameM(mul(T(A4), B4), T(mul(T(A4), B4))) && sameM(mul(A4, T(A4)), T(mul(A4, T(A4)))), "3.2b");

// ================= 3.3 =================
const L5 = [[1, 0, 0], [3, 1, 0], [-2, 1, 1]], U5 = [[2, 1, -1], [0, 1, 2], [0, 0, 3]], LU = mul(L5, U5), UL = mul(U5, L5);
must(sameM(LU, [[2, 1, -1], [6, 4, -1], [-4, -1, 7]]) && sameM(UL, [[7, 0, -1], [-1, 3, 2], [-6, 3, 3]]) && LU[0][0] + LU[1][1] + LU[2][2] === 13 && UL[0][0] + UL[1][1] + UL[2][2] === 13, "3.3a");
const D6 = [[1, 0, 0], [0, 2, 0], [0, 0, 3]];
must(sameM(mul(mul(lin([1, -1], [D6, I3]), lin([1, -2], [D6, I3])), lin([1, -3], [D6, I3])), [[0, 0, 0], [0, 0, 0], [0, 0, 0]]), "3.3b");

// ================= 3.4 =================
const A7 = [[0, 3, 1], [0, 1, 1], [2, 0, 0]];
must(same(mulv(A7, [1, 1, 0]), [3, 1, 2]) && same(mulv(A7, [0, 1, 1]), [4, 2, 0]) && same(mulv(A7, [1, 0, 1]), [1, 1, 2]) && same(mulv(A7, [2, -1, 3]), [0, 2, 4]), "3.4a");
const A8 = [[1, 2, 3], [2, 1, 0], [1, 1, 1]], b8 = [5, 4, 3];
must(info(A8).rank === 2 && same(mulv(A8, [1, 2, 0]), b8) && same(mulv(A8, [1, -2, 1]), [0, 0, 0]), "3.4b");

// ================= 3.5 =================
const A9 = (k) => [[1, 2, -1], [2, 3, 1], [1, 1, k]], b9 = (h) => [1, 1, h];
must([0, 1, 3, -2].every((k) => info(A9(k)).rank === 3) && info(A9(2)).rank === 2 && info(aug(A9(2), b9(0))).rank === 2 && [1, -3].every((h) => info(aug(A9(2), b9(h))).rank === 3), "3.5a");
const n9 = info(A9(2)).nul[0], p9 = [-1, 1, 0], x9 = [-6, 4, 1];
must(same(mulv(A9(2), p9), b9(0)) && same(mulv(A9(2), n9), [0, 0, 0]) && same(mulv(A9(3), x9), b9(1)), "3.5a sols");
const A10 = [[1, -2, 1, 0], [2, -4, 3, 1], [-1, 2, 0, 1]], b10 = [1, 3, 0];
const p10 = [0, 0, 1, 0], h10 = [[2, 1, 0, 0], [1, 0, -1, 1]];
must(same(mulv(A10, p10), b10) && h10.every((x) => same(mulv(A10, x), [0, 0, 0])) && info(A10).rank === 2, "3.5b");

// ================= 3.6 =================
const A11 = [[2, -1, 0], [1, 3, 1], [0, 2, -1]], B11 = [[1, 0, 2], [-1, 1, 0], [3, 1, 1]], AB11 = mul(A11, B11), BA11 = mul(B11, A11);
must(sameM(AB11, [[3, -1, 4], [1, 4, 3], [-5, 1, -1]]) && sameM(BA11, [[2, 3, -2], [-1, 4, 1], [7, 2, 0]]), "3.6a");
const A12 = [[3, 1], [0, 1]], X12 = (p, q) => [[p, q], [0, p - 2 * q]];
must([[1, 0], [2, -1], [0, 3]].every(([p, q]) => sameM(mul(A12, X12(p, q)), mul(X12(p, q), A12))) && !sameM(mul(A12, [[1, 0], [1, 1]]), mul([[1, 0], [1, 1]], A12)), "3.6b");
const H12 = [[0, 0, 1, 0], [-1, 2, 0, 1], [0, 0, -2, 0], [0, 0, -1, 0]]; // AX − XA = 0 as equations in (p, q, r, s)
must([[1, 0], [2, -1]].every(([p, q]) => same(mulv(H12, [p, q, 0, p - 2 * q]), [0, 0, 0, 0])), "3.6b sys");

// ================= 3.7 =================
const N13 = [[0, 1, 0], [0, 0, 1], [0, 0, 0]], A13 = lin([2, 1], [I3, N13]), N13s = mul(N13, N13);
const pw = (n) => lin([2 ** n, n * 2 ** (n - 1), ((n * (n - 1)) / 2) * 2 ** (n - 2)], [I3, N13, N13s]);
let P13 = I3; for (let n = 1; n <= 6; n++) { P13 = mul(P13, A13); must(sameM(P13, pw(n)), `3.7a ${n}`); }
must(sameM(pw(5), [[32, 80, 80], [0, 32, 80], [0, 0, 32]]), "3.7a 5");
const A14 = [[2, 1, 0], [1, -1, 2]], AtA = mul(T(A14), A14), AAt = mul(A14, T(A14));
must(sameM(AAt, [[5, 1], [1, 6]]) && AtA[0][0] + AtA[1][1] + AtA[2][2] === 11 && same(mulv(A14, [1, 1, 1]), [3, 2]) && mulv(AtA, [1, 1, 1]).reduce((s, x) => s + x, 0) === 13, "3.7b");

export const L3P = {
  "3.1": [
    L3(S`Find the \(2\times3\) matrices \(X\) and \(Y\) with \(X+2Y=${M(A1)}\) and \(3X-Y=${M(B1)}\). Check both equations.`,
      S`\(X=${M(X1)}\), \(Y=${M(Y1)}\)`,
      [S`Treat \(X\) and \(Y\) like unknown numbers. Twice the second equation: \(6X-2Y=${M(lin([2], [B1]))}\).`,
        S`Add it to the first: \(7X=${M(A1)}+${M(lin([2], [B1]))}=${M(lin([1, 2], [A1, B1]))}\), so \(X=${M(X1)}\).`,
        S`From the second equation: \(Y=3X-B=${M(lin([3], [X1]))}-${M(B1)}=${M(Y1)}\).`,
        S`Check: \(X+2Y=${M(X1)}+${M(lin([2], [Y1]))}=${M(A1)}\) ✓ and \(3X-Y=${M(lin([3], [X1]))}-${M(Y1)}=${M(B1)}\) ✓.`],
      MP(A1, "X + 2Y")),
    L3(S`Let \(E_1=${M(E2[0])}\), \(E_2=${M(E2[1])}\), \(E_3=${M(E2[2])}\) and \(D=${M([["h", 1], [2, "h^2-1"]])}\). (a) Find every \(h\) for which \(D=aE_1+bE_2+cE_3\) for some \(a,b,c\). (b) Find \(a,b,c\) for each such \(h\) and check. (c) Explain why four equations in three unknowns can still be consistent.`,
      S`(a) \(h=2\) or \(h=-1\); (b) \(h=2\): \((3,2,-1)\); \(h=-1\): \((0,2,-1)\)`,
      [S`\(aE_1+bE_2+cE_3=${M([["a+c", "b+c"], ["b", "a"]])}\). Matching entries \((1,1),(1,2),(2,1),(2,2)\) gives an augmented matrix in \(a,b,c\): \[${am([[1, 0, 1, "h"], [0, 1, 1, 1], [0, 1, 0, 2], [1, 0, 0, "h^2-1"]])}\]`,
        S`\(R_4\to R_4-R_1\): \([\,0\ 0\ {-1}\mid h^2-h-1\,]\). \(R_3\to R_3-R_2\): \([\,0\ 0\ {-1}\mid1\,]\). \(R_4\to R_4-R_3\): \[${am([[1, 0, 1, "h"], [0, 1, 1, 1], [0, 0, -1, 1], [0, 0, 0, "h^2-h-2"]])}\]`,
        S`(a) Consistent exactly when \(h^2-h-2=(h-2)(h+1)=0\): \(h=2\) or \(h=-1\).`,
        S`(b) Back-substitute: \(c=-1\), \(b=1-c=2\), \(a=h-c=h+1\). \(h=2\): \(3E_1+2E_2-E_3=${M(lin([3, 2, -1], E2))}=D\) ✓. \(h=-1\): \(0E_1+2E_2-E_3=${M(lin([0, 2, -1], E2))}=D\) ✓.`,
        S`(c) Only three of the four rows can hold pivots; the fourth reduces to \(0=h^2-h-2\), which holds for the two values in (a) and fails otherwise.`]),
  ],
  "3.2": [
    L3(S`\(A=${M(A3)}\). (a) Write \(A=S+K\) with \(S\) symmetric and \(K\) skew-symmetric. (b) Check \(S^T=S\), \(K^T=-K\) and \(S+K=A\). (c) For \(\vec x=(1,2,3)\), show that \(\vec x\cdot K\vec x=0\), and explain why this holds for every \(\vec x\).`,
      S`(a) \(S=${M(S3)}\), \(K=${M(K3)}\); (c) \(K\vec x=(-2,7,-4)\), \(\vec x\cdot K\vec x=0\)`,
      [S`(a) \(A^T=${M(T(A3))}\), \(A+A^T=${M(lin([1, 1], [A3, T(A3)]))}\), \(A-A^T=${M(lin([1, -1], [A3, T(A3)]))}\).`,
        S`\(S=\tfrac12(A+A^T)=${M(S3)}\), \(K=\tfrac12(A-A^T)=${M(K3)}\).`,
        S`(b) \(S\) has equal entries across the diagonal ✓; \(K\) has zero diagonal and \(k_{ji}=-k_{ij}\) ✓; \(S+K=${M(lin([1, 1], [S3, K3]))}=A\) ✓.`,
        S`(c) \(${prodS(K3, [1, 2, 3])}\), and \((1,2,3)\cdot(-2,7,-4)=-2+14-12=0\).`,
        S`In general \(\vec x\cdot K\vec x=\vec x^TK\vec x\) is a number, so it equals its transpose \(\vec x^TK^T\vec x=-\vec x^TK\vec x\); hence it is 0.`],
      MP(A3, "A")),
    L3(S`\(A=${M(A4)}\), \(B=${M(B4)}\). (a) Compute \(AB^T\) and \(BA^T\), and show \(BA^T=(AB^T)^T\). (b) Compute \(A^TB\); is it symmetric? (c) Show that \(AA^T\) is symmetric, and explain why it always is.`,
      S`(a) \(AB^T=${M(mul(A4, T(B4)))}\), \(BA^T=${M(mul(B4, T(A4)))}\); (b) \(${M(mul(T(A4), B4))}\), not symmetric; (c) \(AA^T=${M(mul(A4, T(A4)))}\)`,
      [S`(a) \(AB^T=${M(A4)}${M(T(B4))}=${M(mul(A4, T(B4)))}\) (entry \((1,2)=2(0)+0(1)+1(2)=2\)).`,
        S`\(BA^T=${M(B4)}${M(T(A4))}=${M(mul(B4, T(A4)))}\), the transpose of \(AB^T\) ✓, as \((AB^T)^T=(B^T)^TA^T=BA^T\).`,
        S`(b) \(A^TB=${M(T(A4))}${M(B4)}=${M(mul(T(A4), B4))}\). Entry \((1,2)=7\) but entry \((2,1)=0\): not symmetric.`,
        S`(c) \(AA^T=${M(A4)}${M(T(A4))}=${M(mul(A4, T(A4)))}\), symmetric ✓. Always: \((AA^T)^T=(A^T)^TA^T=AA^T\).`],
      MP(mul(T(A4), B4), "AᵀB")),
  ],
  "3.3": [
    L3(S`\(L=${M(L5)}\) is lower triangular and \(U=${M(U5)}\) is upper triangular. (a) Compute \(LU\) and \(UL\). (b) Which of them is triangular, and what are the diagonal entries of each? (c) Compare \(\operatorname{tr}(LU)\) and \(\operatorname{tr}(UL)\).`,
      S`(a) \(LU=${M(LU)}\), \(UL=${M(UL)}\); (b) neither is triangular; (c) both traces are 13`,
      [S`(a) \(LU=${M(L5)}${M(U5)}=${M(LU)}\) (entry \((3,3)=(-2)(-1)+1(2)+1(3)=7\)).`,
        S`\(UL=${M(U5)}${M(L5)}=${M(UL)}\) (entry \((1,1)=2(1)+1(3)+(-1)(-2)=7\)).`,
        S`(b) Neither is triangular: a lower times an upper (or the reverse) fills both corners. Diagonals: \(LU\): \(2,4,7\); \(UL\): \(7,3,3\).`,
        S`(c) \(\operatorname{tr}(LU)=2+4+7=13\) and \(\operatorname{tr}(UL)=7+3+3=13\): equal, as \(\operatorname{tr}(XY)=\operatorname{tr}(YX)\) always.`],
      MP(LU, "LU")),
    L3(S`\(D=\operatorname{diag}(1,2,3)\). (a) For a general \(3\times3\) matrix \(A=[a_{ij}]\), find the entries of \(DA\) and \(AD\). (b) Show that \(DA=AD\) forces \(A\) to be diagonal. (c) Show that \((D-I)(D-2I)(D-3I)=0\).`,
      S`(a) \((DA)_{ij}=d_ia_{ij}\), \((AD)_{ij}=a_{ij}d_j\); (b) \((d_i-d_j)a_{ij}=0\) with \(d_i\ne d_j\); (c) the product of \(\operatorname{diag}(0,1,2)\), \(\operatorname{diag}(-1,0,1)\), \(\operatorname{diag}(-2,-1,0)\) is 0`,
      [S`(a) \(D\) on the left scales row \(i\) by \(d_i\): \((DA)_{ij}=d_ia_{ij}\). On the right it scales column \(j\): \((AD)_{ij}=a_{ij}d_j\).`,
        S`(b) \(DA=AD\iff(d_i-d_j)a_{ij}=0\) for all \(i,j\). The \(d_i=1,2,3\) are different, so \(a_{ij}=0\) whenever \(i\ne j\): \(A\) is diagonal.`,
        S`Example: \(A=${M([[1, 1, 0], [0, 1, 0], [0, 0, 1]])}\) gives \(DA=${M(mul(D6, [[1, 1, 0], [0, 1, 0], [0, 0, 1]]))}\ne AD=${M(mul([[1, 1, 0], [0, 1, 0], [0, 0, 1]], D6))}\).`,
        S`(c) \(D-I=\operatorname{diag}(0,1,2)\), \(D-2I=\operatorname{diag}(-1,0,1)\), \(D-3I=\operatorname{diag}(-2,-1,0)\). Diagonal matrices multiply entry by entry: \(\operatorname{diag}(0\cdot(-1)(-2),\ 1\cdot0\cdot(-1),\ 2\cdot1\cdot0)=\operatorname{diag}(0,0,0)\).`],
      MP(lin([1, -1], [D6, I3]), "D − I")),
  ],
  "3.4": [
    L3(S`A \(3\times3\) matrix \(A\) has \(A(1,1,0)=(3,1,2)\), \(A(0,1,1)=(4,2,0)\), \(A(1,0,1)=(1,1,2)\). (a) Find the columns \(\vec a_1,\vec a_2,\vec a_3\) of \(A\). (b) Write \(A\). (c) Find \(A(2,-1,3)\) two ways.`,
      S`(a) \(\vec a_1=(0,0,2)\), \(\vec a_2=(3,1,0)\), \(\vec a_3=(1,1,0)\); (b) \(${M(A7)}\); (c) \((0,2,4)\)`,
      [S`\(A(1,1,0)=\vec a_1+\vec a_2\), \(A(0,1,1)=\vec a_2+\vec a_3\), \(A(1,0,1)=\vec a_1+\vec a_3\).`,
        S`(a) Adding all three: \(2(\vec a_1+\vec a_2+\vec a_3)=(8,4,4)\), so \(\vec a_1+\vec a_2+\vec a_3=(4,2,2)\). Subtract each pair: \(\vec a_3=(4,2,2)-(3,1,2)=(1,1,0)\), \(\vec a_1=(4,2,2)-(4,2,0)=(0,0,2)\), \(\vec a_2=(4,2,2)-(1,1,2)=(3,1,0)\).`,
        S`(b) \(A=[\,\vec a_1\ \vec a_2\ \vec a_3\,]=${M(A7)}\). Check: \(${prodS(A7, [0, 1, 1])}\) ✓.`,
        S`(c) Columns: \(2\vec a_1-\vec a_2+3\vec a_3=(0,0,4)-(3,1,0)+(3,3,0)=(0,2,4)\). Rows: \(${prodS(A7, [2, -1, 3])}\) ✓.`]),
    L3(S`\(A=${M(A8)}\) and \(\vec b=${vt(b8)}\). (a) Show that column 3 of \(A\) is a combination of columns 1 and 2. (b) Find every way to write \(\vec b\) as \(x_1\vec a_1+x_2\vec a_2+x_3\vec a_3\). (c) Explain the answer to (b) using (a).`,
      S`(a) \(\vec a_3=2\vec a_2-\vec a_1\); (b) \(\vec x=(1,2,0)+t(1,-2,1)\)`,
      [S`(a) \(2\vec a_2-\vec a_1=2(2,1,1)-(1,2,1)=(3,0,1)=\vec a_3\).`,
        ...augS(A8, b8, S`(b) Reduce \([\,A\mid\vec b\,]\)`),
        S`\(x_3=t\) free: \(\vec x=(1,2,0)+t(1,-2,1)\). Check: \(${prodS(A8, [1, 2, 0])}\) ✓ and \(${prodS(A8, [1, -2, 1])}\) ✓.`,
        S`(c) By (a), \(\vec a_1-2\vec a_2+\vec a_3=\vec 0\): adding any multiple of \((1,-2,1)\) to a solution changes nothing, so there are infinitely many.`]),
  ],
  "3.5": [
    L3(S`\(A=${M([[1, 2, -1], [2, 3, 1], [1, 1, "k"]])}\), \(\vec b=(1,1,h)\). (a) For which \(k,h\) does \(A\vec x=\vec b\) have no solution, exactly one, infinitely many? (b) Solve for \(k=2\), \(h=0\) in vector form. (c) Solve for \(k=3\), \(h=1\).`,
      S`(a) one if \(k\ne2\); infinitely many if \(k=2,h=0\); none if \(k=2,h\ne0\); (b) \(${vt(p9)}+t${vt(n9)}\); (c) \(${vt(x9)}\)`,
      [S`\[${am([[1, 2, -1, 1], [2, 3, 1, 1], [1, 1, "k", "h"]])}\xrightarrow[R_3\to R_3-R_1]{R_2\to R_2-2R_1}${am([[1, 2, -1, 1], [0, -1, 3, -1], [0, -1, "k+1", "h-1"]])}\xrightarrow{R_3\to R_3-R_2}${am([[1, 2, -1, 1], [0, -1, 3, -1], [0, 0, "k-2", "h"]])}\]`,
        S`(a) \(k\ne2\): three pivots, exactly one solution. \(k=2\), \(h=0\): row \([\,0\ 0\ 0\mid0\,]\), a free variable: infinitely many. \(k=2\), \(h\ne0\): \([\,0\ 0\ 0\mid h\,]\): none.`,
        ...augS(A9(2), b9(0), S`(b) \(k=2\), \(h=0\): reduce fully`),
        S`\(x_3=t\): \(\vec x=${vt(p9)}+t${vt(n9)}\). Check: \(${prodS(A9(2), p9)}\) ✓, \(${prodS(A9(2), n9)}\) ✓.`,
        ...augS(A9(3), b9(1), S`(c) \(k=3\), \(h=1\)`), S`Check: \(${prodS(A9(3), x9)}\) ✓.`]),
    L3(S`\(A=${M(A10)}\), \(\vec b=${vt(b10)}\). (a) Solve \(A\vec x=\vec b\) in vector form \(\vec x=\vec p+s\vec u+t\vec w\). (b) Without further elimination, state the general solution of \(A\vec x=\vec 0\) and its dimension. (c) Check \(\vec p\), \(\vec u\), \(\vec w\) with products.`,
      S`(a) \(\vec x=${vt(p10)}+s${vt(h10[0])}+t${vt(h10[1])}\); (b) \(s${vt(h10[0])}+t${vt(h10[1])}\), dimension 2`,
      [...augS(A10, b10, S`(a) Reduce \([\,A\mid\vec b\,]\)`),
        S`\(x_2=s\), \(x_4=t\) free: \(x_3=1-t\), \(x_1=1+2s-x_3=2s+t\). So \(\vec x=${vt(p10)}+s${vt(h10[0])}+t${vt(h10[1])}\).`,
        S`(b) The same row operations with \(\vec 0\) on the right drop \(\vec p\): \(A\vec x=\vec 0\iff\vec x=s${vt(h10[0])}+t${vt(h10[1])}\), a plane through \(\vec 0\) (dimension 2, one per free variable).`,
        S`(c) \(${prodS(A10, p10)}\) ✓, \(${prodS(A10, h10[0])}\) ✓, \(${prodS(A10, h10[1])}\) ✓.`]),
  ],
  "3.6": [
    L3(S`\(A=${M(A11)}\), \(B=${M(B11)}\). (a) Compute \(AB\). (b) Recompute column 2 of \(AB\) as \(A\vec b_2\) and row 3 as (row 3 of \(A\))\(B\). (c) Compute \(BA\) and show \(AB\ne BA\).`,
      S`(a) \(${M(AB11)}\); (c) \(BA=${M(BA11)}\)`,
      [S`(a) \(AB=${M(A11)}${M(B11)}=${M(AB11)}\) (entry \((1,1)=2(1)+(-1)(-1)+0(3)=3\)).`,
        S`(b) \(\vec b_2=(0,1,1)\): \(${prodS(A11, [0, 1, 1])}\), column 2 of \(AB\) ✓.`,
        S`Row 3: \((0,2,-1)B=0(1,0,2)+2(-1,1,0)-1(3,1,1)=(-5,1,-1)\), row 3 of \(AB\) ✓.`,
        S`(c) \(BA=${M(B11)}${M(A11)}=${M(BA11)}\). Entry \((1,1)\): \(2\ne3\), so \(AB\ne BA\).`],
      MP(AB11, "AB")),
    L3(S`\(A=${M(A12)}\). (a) Find every \(2\times2\) matrix \(X\) with \(AX=XA\) by writing the condition as a homogeneous system in the entries \(p,q,r,s\) of \(X\). (b) Show that every such \(X\) is \(pI+q(A-3I)\). (c) Give one matrix that does not commute with \(A\).`,
      S`(a) \(X=${M([["p", "q"], [0, "p-2q"]])}\); (b) \(q(A-3I)=${M([[0, "q"], [0, "-2q"]])}\); (c) e.g. \(${M([[1, 0], [1, 1]])}\)`,
      [S`\(X=${M([["p", "q"], ["r", "s"]])}\): \(AX=${M([["3p+r", "3q+s"], ["r", "s"]])}\), \(XA=${M([["3p", "p+q"], ["3r", "r+s"]])}\).`,
        S`\(AX-XA=0\) entry by entry: \(r=0\), \(-p+2q+s=0\), \(-2r=0\), \(-r=0\). As a matrix in \((p,q,r,s)\): \(${M(H12)}\vec x=\vec 0\).`,
        ...red(H12, "Row reduce"),
        S`\(r=0\), \(s=p-2q\), with \(p,q\) free: \(X=${M([["p", "q"], [0, "p-2q"]])}\).`,
        S`(b) \(A-3I=${M([[0, 1], [0, -2]])}\), so \(pI+q(A-3I)=${M([["p", 0], [0, "p"]])}+${M([[0, "q"], [0, "-2q"]])}=${M([["p", "q"], [0, "p-2q"]])}\) ✓.`,
        S`(c) \(${M([[1, 0], [1, 1]])}\) has \(r=1\ne0\): \(A${M([[1, 0], [1, 1]])}=${M(mul(A12, [[1, 0], [1, 1]]))}\ne${M(mul([[1, 0], [1, 1]], A12))}\).`]),
  ],
  "3.7": [
    L3(S`\(A=${M(A13)}=2I+N\) with \(N=${M(N13)}\). (a) Compute \(N^2\) and \(N^3\). (b) Use the binomial expansion to find a formula for \(A^n\). (c) Find \(A^5\), and check the formula against \(A^2\) computed directly.`,
      S`(b) \(A^n=2^nI+n2^{n-1}N+\tfrac{n(n-1)}2 2^{n-2}N^2\); (c) \(A^5=${M(pw(5))}\)`,
      [S`(a) \(N^2=${M(N13s)}\), \(N^3=N^2N=${M([[0, 0, 0], [0, 0, 0], [0, 0, 0]])}\).`,
        S`(b) \(2I\) commutes with \(N\), so \((2I+N)^n=\sum_k\binom nk2^{n-k}N^k\), and all terms with \(N^3\) and beyond vanish: \(A^n=2^nI+n2^{n-1}N+\binom n22^{n-2}N^2\).`,
        S`(c) \(n=5\): \(32I+5\cdot16N+10\cdot8N^2=${M(lin([32], [I3]))}+${M(lin([80], [N13]))}+${M(lin([80], [N13s]))}=${M(pw(5))}\).`,
        S`Check \(n=2\): \(A^2=${M(A13)}${M(A13)}=${M(mul(A13, A13))}\), and \(4I+4N+N^2=${M(pw(2))}\) ✓.`],
      MP(pw(5), "A⁵")),
    L3(S`\(A=${M(A14)}\). (a) Compute \(A^TA\) and \(AA^T\). (b) Check that both are symmetric and compare their traces. (c) For \(\vec x=(1,1,1)\), show that \(\vec x^T(A^TA)\vec x=\|A\vec x\|^2\).`,
      S`(a) \(A^TA=${M(AtA)}\), \(AA^T=${M(AAt)}\); (b) traces 11 and 11; (c) both 13`,
      [S`(a) \(A^TA=${M(T(A14))}${M(A14)}=${M(AtA)}\) (a \(3\times3\) matrix; entry \((i,j)\) = column \(i\) · column \(j\) of \(A\)).`,
        S`\(AA^T=${M(A14)}${M(T(A14))}=${M(AAt)}\) (\(2\times2\); entry \((i,j)\) = row \(i\) · row \(j\)).`,
        S`(b) Both equal their transposes ✓. \(\operatorname{tr}(A^TA)=${AtA[0][0]}+${AtA[1][1]}+${AtA[2][2]}=11\) and \(\operatorname{tr}(AA^T)=5+6=11\): both are the sum of the squares of all entries of \(A\).`,
        S`(c) \(${prodS(AtA, [1, 1, 1])}\), and \((1,1,1)\cdot${vt(mulv(AtA, [1, 1, 1]))}=13\). Also \(A\vec x=${vt(mulv(A14, [1, 1, 1]))}\), \(\|A\vec x\|^2=9+4=13\) ✓.`]),
  ],
};
