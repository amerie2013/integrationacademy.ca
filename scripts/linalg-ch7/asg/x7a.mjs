// LINALG1 chapter 7 assignments — exam-length Hard Level question 12 (2026-12 upgrade): a 3×4 map whose range
// collapses for one k, a map ℝ³ → ℝ² rebuilt from three images with its kernel and preimages, and "f: ℝⁿ → ℝᵐ"
// dimension counting. Data used nowhere else; checked on load.
import { info, T, mulv } from "../xk7.mjs";

const S = String.raw;
const must = (ok, msg) => { if (!ok) throw new Error(`x7a: ${msg}`); };
const same = (a, b) => a.length === b.length && a.every((x, i) => Math.abs(x - b[i]) < 1e-9);

// 7.1: rank 2 exactly when k = 1; then the range is b1 − b2 + b3 = 0 and (1,2,1) is in it
const A1 = (k) => [[1, 2, 0, -1], [2, 5, 1, 0], [1, 3, 1, k]];
must(info(A1(1)).rank === 2 && [0, 2, -1, 3].every((k) => info(A1(k)).rank === 3), "7.1 rank");
must(T(A1(1)).every((c) => c[0] - c[1] + c[2] === 0) && info(A1(1).map((r, i) => [...r, [1, 2, 1][i]])).rank === 2, "7.1 range");
// 7.3: T(1,0,1) = (2,1), T(0,1,1) = (1,−1), T(1,1,1) = (2,2) → A = [[1,0,1],[3,1,−2]]
const A3 = [[1, 0, 1], [3, 1, -2]];
must(same(mulv(A3, [1, 0, 1]), [2, 1]) && same(mulv(A3, [0, 1, 1]), [1, -1]) && same(mulv(A3, [1, 1, 1]), [2, 2]), "7.3 A");
must(same(mulv(A3, [-1, 5, 1]), [0, 0]) && same(mulv(A3, [3, -9, 0]), [3, 0]), "7.3 ker");
// 7.6: f: ℝ⁸ → ℝ⁵ with dim ker 4 → rank 4, dim Null Aᵀ 1
must(8 - 4 === 4 && 5 - 4 === 1 && 8 - 5 === 3, "7.6");

export const X7A = {
  "7.1": S`12. Let \(T:\mathbb R^4\to\mathbb R^3\), \(T(\vec x)=A\vec x\) with \(A=${"\\left[\\begin{array}{cccc}1 & 2 & 0 & -1 \\\\ 2 & 5 & 1 & 0 \\\\ 1 & 3 & 1 & k\\end{array}\\right]"}\). (a) Find the value of \(k\) for which \(T\) is not onto \(\mathbb R^3\). (b) For that \(k\), find one linear equation describing the range, and check it on all four columns. (c) For that \(k\), show that \(\vec b=(1,2,1)\) is in the range and find every \(\vec x\) with \(T(\vec x)=\vec b\) in vector form.`,
  "7.3": S`12. \(T:\mathbb R^3\to\mathbb R^2\) is linear with \(T(1,0,1)=(2,1)\), \(T(0,1,1)=(1,-1)\) and \(T(1,1,1)=(2,2)\). (a) Find \(T(\vec e_1)\), \(T(\vec e_2)\), \(T(\vec e_3)\) and the standard matrix \(A\). (b) Find a basis of \(\ker T\) and check it. (c) Find every \(\vec x\) with \(T(\vec x)=(3,0)\), and explain why the answer is a line parallel to \(\ker T\).`,
  "7.6": S`12. \(f:\mathbb R^8\to\mathbb R^5\) is linear, \(f(\vec x)=A\vec x\). (a) What size is \(A\), and what is the smallest possible \(\dim\ker f\)? Justify with pivots. (b) If \(\dim\ker f=4\), find \(\operatorname{rank}A\), \(\dim\operatorname{Row}A\), \(\dim\operatorname{Col}A\) and \(\dim\operatorname{Null}A^{T}\), and decide whether \(f\) is one-to-one and whether it is onto. (c) Can a linear map \(\mathbb R^5\to\mathbb R^8\) be onto? Can it be one-to-one? Explain.`,
};
