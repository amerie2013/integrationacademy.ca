// LINALG1 chapter 6 assignments — exam-length Hard Level question 12 (2026-12 upgrade). Matrices used nowhere else;
// the stated structure (determinants, the reduction) is checked on load.
import { am, det } from "../bank/la.mjs";

const S = String.raw;
const M = (m) => am(m, false);
const must = (ok, msg) => { if (!ok) throw new Error(`x6a: ${msg}`); };
must(det([[2, 0, 1], [1, 1, 0], [3, 1, 2]]) === 2 && det([[1, 2, 1], [0, 1, 3], [2, 4, 3]]) === 1 && det([[2, 1, 0], [0, 1, 1], [1, 0, 1]]) === 3, "dets");

export const X6A = {
  "6.2": S`12. Let \(A=${M([[2, 0, 1], [1, 1, 0], [3, 1, 2]])}\) and \(B=${M([[1, 2], [0, 1], [1, 0]])}\). (a) Find \(A^{-1}\) by row reducing \([A\mid I]\), showing every operation. (b) Check with the product \(AA^{-1}\). (c) Solve \(AX=B\) in two ways: as \(X=A^{-1}B\), and by reducing \([A\mid B]\) directly; compare.`,
  "6.3": S`12. Let \(A=${M([[1, 2, 1], [0, 1, 3], [2, 4, 3]])}\). (a) Reduce \(A\) to \(I\), writing each operation as an elementary matrix \(E_1,\dots,E_k\). (b) Write \(A^{-1}\) and \(A\) as products of elementary matrices and compute \(A^{-1}\). (c) Find \(\det A\) from the determinants of the \(E_i\), and check by cofactor expansion.`,
  "6.6": S`12. A \(4\times4\) matrix \(A\) is reduced to an upper triangular \(U\) with diagonal \(1,-2,3,2\) by, in order, \(R_1\leftrightarrow R_3\), \(R_2\to R_2-4R_1\), \(R_4\to\tfrac12R_4\), \(R_3\leftrightarrow R_4\). (a) Find \(\det A\). (b) Find \(\det(A^{-1})\), \(\det(-2A^T)\) and \(\det(A^TA^{-1}A^3)\). (c) A matrix \(B\) is obtained from \(A\) by \(R_2\to5R_2\) and \(R_1\to R_1+R_4\). Find \(\det(AB)\) and \(\det(B^{-1}A)\).`,
  "6.7": S`12. Let \(A=${M([[2, 1, 0], [0, 1, 1], [1, 0, 1]])}\). (a) Find \(A^{-1}\) by Gauss–Jordan elimination. (b) Find \(\det A\), all nine cofactors and \(\operatorname{adj}A\), and verify \(A^{-1}=\tfrac1{\det A}\operatorname{adj}A\). (c) Solve \(A\vec x=(3,2,1)\) with Cramer's rule and check with (a).`,
};
