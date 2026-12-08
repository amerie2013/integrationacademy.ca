// LINALG1 chapter 5 assignments — exam-length Hard Level question 12 (2026-12 upgrade). Matrices and sets used
// nowhere else in the course; the stated structure (ranks, dependencies, orthogonality) is checked on load.
import { am } from "../bank/la.mjs";
import { info, T } from "../xk5.mjs";

const S = String.raw;
const M = (m) => am(m, false);
const must = (ok, msg) => { if (!ok) throw new Error(`x5a: ${msg}`); };

const U3 = [[1, 2, 1, 1], [1, 1, 2, 0], [1, 3, 0, 2]];
must(info(T(U3)).rank === 2, "5.3");
const K4 = (k) => [[1, 1, 1, 1, 1], [1, 2, 3, 4, 5], [1, 3, 5, k, 9]];
must(info(K4(7)).rank === 2 && info(K4(6)).rank === 3, "5.4");
const O5 = [[1, 1, 1, 1], [1, 1, -1, -1], [1, -1, 0, 0]];
must(O5.every((u, i) => O5.every((w, j) => i === j || u.reduce((s, x, k) => s + x * w[k], 0) === 0)), "5.5");
const A6 = [[1, -2, 1, 0, 2], [2, -4, 3, 1, 3], [1, -2, 0, -1, 3]];
must(info(A6).rank === 2, "5.6");
const A7 = [[1, 0, 2, 1, 0, 1], [0, 1, 1, -1, 2, 0], [1, 2, 4, -1, 4, 1], [1, -1, 1, 2, -2, 1]];
must(info(A7).rank === 2 && info(T(A7)).nul.length === 2, "5.7");

export const X5A = {
  "5.3": S`12. Let \(W=\{(a+b+c,\ \ 2a+b+3c,\ \ a+2b,\ \ a+2c):\ a,b,c\in\mathbb R\}\). (a) Show that \(W\) is a subspace of \(\mathbb R^4\) by writing it as a span. (b) Row reduce to find a basis of \(W\) and \(\dim W\); express the redundant spanning vector in terms of your basis. (c) Show that \((3,5,4,2)\in W\) and find its coordinates in your basis. (d) Extend your basis to a basis of \(\mathbb R^4\) using standard basis vectors, and justify.`,
  "5.4": S`12. Let \(S_k\) be the solution space of \(x_1+x_2+x_3+x_4+x_5=0\), \(x_1+2x_2+3x_3+4x_4+5x_5=0\), \(x_1+3x_2+5x_3+kx_4+9x_5=0\). (a) Row reduce with \(k\) kept as a letter and find \(\dim S_k\) for every \(k\). (b) For the value of \(k\) where the dimension is largest, find a basis of \(S_k\). (c) Explain, using dimension, why \(S_k\) can never be a line.`,
  "5.5": S`12. (a) Show that \(\vec w_1=(1,1,1,1)\), \(\vec w_2=(1,1,-1,-1)\), \(\vec w_3=(1,-1,0,0)\) are mutually orthogonal. (b) Find a nonzero \(\vec w_4\) orthogonal to all three by solving a homogeneous system. (c) Turn \(\{\vec w_1,\dots,\vec w_4\}\) into an orthonormal basis of \(\mathbb R^4\). (d) Find the coordinates of \((3,1,4,2)\) in the orthogonal basis using dot products only, and check by recombining.`,
  "5.6": S`12. Let \(A=${M(A6)}\). (a) Find bases of \(\operatorname{Null}A\), \(\operatorname{Col}A\) and \(\operatorname{Row}A\). (b) Row reduce \([A\mid\vec b]\) for a general \(\vec b=(b_1,b_2,b_3)\) and give the condition for \(\vec b\in\operatorname{Col}A\); describe \(\operatorname{Col}A\) geometrically. (c) Decide whether \((1,1,2)\in\operatorname{Col}A\) and whether \((1,-2,2,1,1)\in\operatorname{Row}A\).`,
  "5.7": S`12. A linear function \(f:\mathbb R^6\to\mathbb R^4\) is given by \(f(\vec x)=A\vec x\) with \(A=${M(A7)}\). (a) Find the rank of \(A\) and bases of \(\operatorname{Row}A\), \(\operatorname{Col}A\) and \(\operatorname{Null}A\); verify rank–nullity. (b) Find a basis of \(\operatorname{Null}A^T\) by row reducing \(A^T\), verify \(\dim\operatorname{Null}A^T=4-\operatorname{rank}A\), and interpret the basis vectors as relations among the rows of \(A\). (c) Is \(f\) onto \(\mathbb R^4\)? Give a vector \(\vec b\) for which \(A\vec x=\vec b\) has no solution, and justify with \(\operatorname{Null}A^T\).`,
};
