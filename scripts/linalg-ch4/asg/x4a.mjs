// LINALG1 chapter 4 assignments — exam-length Hard Level question 12 (2026-12 upgrade): a span condition with a
// quadratic and the equations of a plane in ℝ⁴, a spanning condition with a parameter and the hyperplane it collapses
// to, and a basis condition with dependence relations and coordinates. Data used nowhere else; checked on load.
import { info, coords, T } from "../xk4.mjs";

const S = String.raw;
const must = (ok, msg) => { if (!ok) throw new Error(`x4a: ${msg}`); };
const same = (a, b) => a.length === b.length && a.every((x, i) => Math.abs(x - b[i]) < 1e-9);
const comb = (cs, vs) => vs[0].map((_, i) => vs.reduce((s, u, k) => s + cs[k] * u[i], 0));
const dot = (a, b) => a.reduce((s, x, i) => s + x * b[i], 0);

// 4.1: b(h) = (h, 3, h², 6−3h) in Span{(1,2,0,1),(0,1,1,2)} iff h = 1 or −3; the span is 2x1−x2+x3=0, 3x1−2x2+x4=0
const U = [[1, 2, 0, 1], [0, 1, 1, 2]], b1 = (h) => [h, 3, h * h, 6 - 3 * h];
must([1, -3].every((h) => same(comb([h, 3 - 2 * h], U), b1(h))) && [0, 2, -1].every((h) => info(T([...U, b1(h)])).rank === 3), "4.1");
must(U.every((u) => dot(u, [2, -1, 1, 0]) === 0 && dot(u, [3, -2, 0, 1]) === 0) && dot(b1(2), [2, -1, 1, 0]) === 5, "4.1 eqs");
// 4.2: (1,1,0,0), (0,1,1,0), (0,0,1,k), (k,0,0,1) span ℝ⁴ iff k ≠ ±1
const E = (k) => [[1, 1, 0, 0], [0, 1, 1, 0], [0, 0, 1, k], [k, 0, 0, 1]];
must([1, -1].every((k) => info(T(E(k))).rank === 3) && [0, 2, -2, 3].every((k) => info(T(E(k))).rank === 4), "4.2");
must(E(1).every((v) => dot(v, [1, -1, 1, -1]) === 0) && E(-1).every((v) => dot(v, [1, -1, 1, 1]) === 0), "4.2 eqs");
// 4.6: basis unless k = 0 or 2; relations v3+v4 = v1+v2 (k=0), v1−v2−v3+v4 = 0 (k=2); k=1 coords of (3,2,4,0)
const B = (k) => [[1, 0, 1, 0], [0, 1, 0, 1], [1, 1, k, 0], [0, k, 1, 1]];
must([0, 2].every((k) => info(T(B(k))).rank === 3) && [1, -1, 3].every((k) => info(T(B(k))).rank === 4), "4.6");
must(same(comb([-1, -1, 1, 1], B(0)), [0, 0, 0, 0]) && same(comb([1, -1, -1, 1], B(2)), [0, 0, 0, 0]) && same(coords(B(1), [3, 2, 4, 0]), [1, -1, 2, 1]), "4.6 rel");

export const X4A = {
  "4.1": S`12. Let \(\vec u_1=(1,2,0,1)\), \(\vec u_2=(0,1,1,2)\) and \(\vec b=(h,\ 3,\ h^2,\ 6-3h)\). (a) Find every \(h\) for which \(\vec b\in\operatorname{Span}\{\vec u_1,\vec u_2\}\), and for each one write \(\vec b\) as a combination, checking all four entries. (b) Find two linear equations whose solution set is exactly \(\operatorname{Span}\{\vec u_1,\vec u_2\}\), and check them on \(\vec u_1\) and \(\vec u_2\). (c) Use (b) to explain why the fourth entry of \(\vec b\) never decides the answer to (a), and show that \(h=2\) fails.`,
  "4.2": S`12. Let \(\vec v_1=(1,1,0,0)\), \(\vec v_2=(0,1,1,0)\), \(\vec v_3=(0,0,1,k)\), \(\vec v_4=(k,0,0,1)\). (a) Row reduce \([\,\vec v_1\ \vec v_2\ \vec v_3\ \vec v_4\,]\) and show that the last pivot is \(1-k^2\). (b) Find every \(k\) for which the vectors do not span \(\mathbb R^4\). (c) For each such \(k\), find one linear equation describing the span, check it on all four vectors, and give a vector of \(\mathbb R^4\) that is not in the span.`,
  "4.6": S`12. Let \(\mathcal B_k=\{(1,0,1,0),\ (0,1,0,1),\ (1,1,k,0),\ (0,k,1,1)\}\). (a) Find every \(k\) for which \(\mathcal B_k\) is not a basis of \(\mathbb R^4\). (b) For each such \(k\), find a dependence relation among the four vectors and check it. (c) For \(k=1\), find the coordinates of \(\vec x=(3,2,4,0)\) with respect to \(\mathcal B_1\) by reducing an augmented matrix, and check by rebuilding \(\vec x\).`,
};
