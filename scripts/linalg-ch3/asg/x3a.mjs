// LINALG1 chapter 3 assignments — exam-length Hard Level question 12 (2026-12 upgrade): AᵀA and AAᵀ with a matrix
// rebuilt from its symmetric and skew parts, a 3×3 matrix found from three images by one augmented reduction, and a
// parameter fixed by comparing entries of AB and BA. Data used nowhere else; checked on load.
import { am } from "../bank/la.mjs";
import { mul, T } from "../bank/gen3.mjs";
import { info, mulv } from "../xk3.mjs";

const S = String.raw;
const M = (m) => am(m, false);
const must = (ok, msg) => { if (!ok) throw new Error(`x3a: ${msg}`); };
const same = (a, b) => a.length === b.length && a.every((x, i) => Math.abs(x - b[i]) < 1e-9);
const add = (cs, Ms) => Ms[0].map((r, i) => r.map((_, j) => Ms.reduce((s, X, k) => s + cs[k] * X[i][j], 0)));
const tr = (A) => A.reduce((s, r, i) => s + r[i], 0);

// 3.2: tr(AᵀA) = tr(AAᵀ) = 16; X = (S0 + K0)/2
const A2 = [[2, 1, -1], [0, 3, 1]];
must(tr(mul(T(A2), A2)) === 16 && tr(mul(A2, T(A2))) === 16, "3.2 traces");
const S0 = [[2, 3, 1], [3, 4, -1], [1, -1, 0]], K0 = [[0, 1, 3], [-1, 0, -1], [-3, 1, 0]], X2 = add([0.5, 0.5], [S0, K0]);
must(same(X2.flat(), [1, 2, 2, 1, 2, -1, -1, 0, 0]) && same(add([1, 1], [X2, T(X2)]).flat(), S0.flat()) && same(add([1, -1], [X2, T(X2)]).flat(), K0.flat()), "3.2 X");
// 3.4: images of (1,2,0), (0,1,1), (1,0,1)
const A4 = [[1, 1, 0], [0, 0, 2], [2, 1, 1]];
must(same(mulv(A4, [1, 2, 0]), [3, 0, 4]) && same(mulv(A4, [0, 1, 1]), [1, 2, 2]) && same(mulv(A4, [1, 0, 1]), [1, 2, 3]), "3.4 images");
must(info(T([[1, 2, 0], [0, 1, 1], [1, 0, 1]])).rank === 3 && info(A4).rank === 3 && same(mulv(A4, [1, 1, 1]), [2, 2, 4]), "3.4 rank");
// 3.6: (AB)_{32} = −k and (BA)_{23} = −1, so k = 1
const A6 = (k) => [[1, 2, 0], [0, 1, -1], [1, 0, k]], B6 = [[2, 0, 1], [1, 1, 0], [0, -1, 1]];
must([0, 1, 2, -3].every((k) => mul(A6(k), B6)[2][1] === -k && mul(B6, A6(k))[1][2] === -1), "3.6 entries");
must(tr(mul(A6(1), B6)) === tr(mul(B6, A6(1))) && !same(mul(A6(1), B6).flat(), mul(B6, A6(1)).flat()), "3.6 k=1");

export const X3A = {
  "3.2": S`12. (a) Prove that \(A^TA\) and \(AA^T\) are symmetric for every \(m\times n\) matrix \(A\), and that \(\operatorname{tr}(A^TA)=\operatorname{tr}(AA^T)\) equals the sum of the squares of the entries of \(A\). (b) Check all three claims for \(A=${M(A2)}\), computing both products in full. (c) Find the \(3\times3\) matrix \(X\) with \(X+X^T=${M(S0)}\) and \(X-X^T=${M(K0)}\), and check both equations.`,
  "3.4": S`12. A \(3\times3\) matrix \(A\) has \(A(1,2,0)=(3,0,4)\), \(A(0,1,1)=(1,2,2)\) and \(A(1,0,1)=(1,2,3)\). (a) Write the three conditions as one matrix equation \(AX=Y\), then find \(A\) by reducing \([\,X^T\mid Y^T\,]\) (the right block becomes \(A^T\)). Show every matrix. (b) Check \(A\) on all three vectors, and find \(A(1,1,1)\) two ways. (c) Show that \(A\vec x=\vec 0\) has only the solution \(\vec x=\vec 0\).`,
  "3.6": S`12. Let \(A=${M([[1, 2, 0], [0, 1, -1], [1, 0, "k"]])}\) and \(B=${M(B6)}\). (a) Find \(k\) so that the \((3,2)\) entry of \(AB\) equals the \((2,3)\) entry of \(BA\). (b) For this \(k\), compute \(AB\) and \(BA\) in full, show \(AB\ne BA\), and check \(\operatorname{tr}(AB)=\operatorname{tr}(BA)\). (c) Without computing \(B^TA^T\) entry by entry, give its column 2, and explain why.`,
};
