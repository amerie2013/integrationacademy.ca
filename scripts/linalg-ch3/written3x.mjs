// LINALG1 chapter 3 — exam-length long-answer questions (2026-12 upgrade): 9–10 marks, linked parts, every reduction
// written out (stepsLine). Appended to WRITTEN in written.mjs (the older questions stay).
// A system with two parameters solved in vector form; 3×3 products both ways with the trace and (A+B)² checks; a
// matrix rebuilt from images whose columns are dependent; powers of a 2×2 matrix from A² = 5A − 6I.
// Every value is checked; data appear nowhere else.
import { F } from "./bank/gen3.mjs";
import { am, stepsLine } from "./bank/la.mjs";
import { mul, T } from "./bank/gen3.mjs";
import { info, mulv } from "./xk3.mjs";

const S = String.raw;
const TT = { 4: "3.4 Matrix–Vector Multiplication", 5: "3.5 Linear Systems as Ax = b", 6: "3.6 Matrix Multiplication", 7: "3.7 Properties of Matrix Multiplication and Powers" };
const D = (s) => s.replace(/\\\(|\\\)/g, "$");
const W = (t, points, prompt, feedback, fig) => ({ topic: TT[t], difficulty: "hard", points, prompt: D(prompt), feedback: D(feedback), kind: "long_answer", answer: null, choices: null, fig });
const must = (ok, msg) => { if (!ok) throw new Error(`written3x: ${msg}`); };
const same = (a, b) => a.length === b.length && a.every((x, i) => Math.abs(x - b[i]) < 1e-9);
const sameM = (A, B) => same(A.flat(), B.flat());
const add = (cs, Ms) => Ms[0].map((r, i) => r.map((_, j) => Ms.reduce((s, X, k) => s + cs[k] * X[i][j], 0)));
const vt = (x) => `(${x.join(",")})`;
const M = (m) => am(m, false);
const C = (x) => am(x.map((t) => [t]), false);
const aug = (A, b) => A.map((r, i) => [...r, b[i]]);
const prodS = (A, x) => S`${M(A)}${C(x)}=${C(mulv(A, x))}`;
const tr = (A) => A.reduce((s, r, i) => s + r[i], 0);

// 3.5: two parameters
const A5 = (k) => [[1, 2, 1], [2, 5, 4], [1, 3, k]], b5 = (h) => [1, 3, h];
must(info(A5(3)).rank === 2 && info(aug(A5(3), b5(2))).rank === 2 && info(aug(A5(3), b5(0))).rank === 3 && info(A5(4)).rank === 3, "3.5a");
const p5 = [-1, 1, 0], n5 = [3, -2, 1], x5 = [2, -1, 1];
must(same(mulv(A5(3), p5), b5(2)) && same(mulv(A5(3), n5), [0, 0, 0]) && same(mulv(A5(4), x5), b5(3)), "3.5b");
// 3.6: products both ways
const A6 = [[1, 0, 2], [-1, 1, 0], [0, 3, 1]], B6 = [[2, 1, 0], [0, 1, -1], [1, 0, 1]], AB6 = mul(A6, B6), BA6 = mul(B6, A6);
const sq = (X) => mul(X, X), S6 = add([1, 1], [A6, B6]), Dif = add([1, -1, -2, -1], [sq(S6), sq(A6), AB6, sq(B6)]);
must(tr(AB6) === tr(BA6) && !sameM(AB6, BA6) && sameM(Dif, add([1, -1], [BA6, AB6])), "3.6");
// 3.4: a matrix from three images
const A4 = [[1, 1, 0], [2, 0, 1], [3, 1, 1]], I4 = info(A4);
must(same(mulv(A4, [1, 0, 0]), [1, 2, 3]) && same(mulv(A4, [1, 1, 0]), [2, 2, 4]) && same(mulv(A4, [1, 1, 1]), [2, 3, 5]), "3.4a");
must(I4.rank === 2 && same(I4.nul[0], [-0.5, 0.5, 1]) && same(mulv(A4, [1, -1, -2]), [0, 0, 0]) && info(aug(A4, [1, 0, 0])).rank === 3, "3.4b");
// 3.7: Cayley–Hamilton powers
const A7 = [[5, -3], [2, 0]], I2 = [[1, 0], [0, 1]];
must(sameM(sq(A7), add([5, -6], [A7, I2])), "3.7a");
const ab = [[1, 0]]; for (let n = 1; n < 5; n++) { const [a, b] = ab[n - 1]; ab.push([5 * a + b, -6 * a]); }
let P7 = I2; for (let n = 1; n <= 5; n++) { P7 = mul(P7, A7); must(sameM(P7, add(ab[n - 1], [A7, I2])), `3.7 power ${n}`); }
must(same(ab[4], [211, -390]) && P7[1][0] === 422, "3.7b");
must(sameM(mul(add([1, -2], [A7, I2]), add([1, -3], [A7, I2])), [[0, 0], [0, 0]]), "3.7c");

export const WX = [
  W(5, 10, S`\(A=${M([[1, 2, 1], [2, 5, 4], [1, 3, "k"]])}\) and \(\vec b=(1,3,h)\). (a) Reduce \([\,A\mid\vec b\,]\) with \(k\) and \(h\) in place, and state for which \(k,h\) the system \(A\vec x=\vec b\) has no solution, exactly one, or infinitely many. [4] (b) For \(k=3\), \(h=2\), give the solution in vector form \(\vec p+t\vec n\) and check \(\vec p\) and \(\vec n\) with products. [3] (c) For \(k=4\), \(h=3\), find the solution and check it. [2] (d) Explain why \(\vec n\) from (b) solves \(A\vec x=\vec 0\). [1]`,
    S`(a) \[${am([[1, 2, 1, 1], [2, 5, 4, 3], [1, 3, "k", "h"]])}\xrightarrow[R_3\to R_3-R_1]{R_2\to R_2-2R_1}${am([[1, 2, 1, 1], [0, 1, 2, 1], [0, 1, "k-1", "h-1"]])}\xrightarrow{R_3\to R_3-R_2}${am([[1, 2, 1, 1], [0, 1, 2, 1], [0, 0, "k-3", "h-2"]])}\] \(k\ne3\): three pivots, exactly one solution (any \(h\)). \(k=3\), \(h=2\): a zero row, infinitely many. \(k=3\), \(h\ne2\): the row \([\,0\ 0\ 0\mid h-2\,]\) is inconsistent, no solution. (b) ${stepsLine(aug(A5(3), b5(2)))} \(x_3=t\): \(x_2=1-2t\), \(x_1=-1+3t\), so \(\vec x=${vt(p5)}+t${vt(n5)}\). Check: \(${prodS(A5(3), p5)}\) ✓ and \(${prodS(A5(3), n5)}\) ✓. (c) ${stepsLine(aug(A5(4), b5(3)))} \(\vec x=${vt(x5)}\). Check: \(${prodS(A5(4), x5)}\) ✓. (d) \(\vec n=(\vec p+\vec n)-\vec p\) is a difference of two solutions, so \(A\vec n=\vec b-\vec b=\vec 0\).`,
    F.mat(A5(3), { label: "A (k = 3)" })),
  W(6, 9, S`\(A=${M(A6)}\), \(B=${M(B6)}\). (a) Compute \(AB\), and recompute its column 2 as \(A\vec b_2\). [3] (b) Compute \(BA\) and show \(AB\ne BA\) but \(\operatorname{tr}(AB)=\operatorname{tr}(BA)\). [3] (c) Show that \((A+B)^2-(A^2+2AB+B^2)=BA-AB\), and compute this matrix. [3]`,
    S`(a) \(AB=${M(A6)}${M(B6)}=${M(AB6)}\) (e.g. entry \((1,1)=1(2)+0(0)+2(1)=4\)). Column 2: \(${prodS(A6, [1, 1, 0])}\) ✓. (b) \(BA=${M(B6)}${M(A6)}=${M(BA6)}\); entry \((1,1)\): \(${BA6[0][0]}\ne${AB6[0][0]}\), so \(AB\ne BA\). Traces: \(${AB6.map((r, i) => r[i]).join("+")}=${tr(AB6)}\) and \(${BA6.map((r, i) => r[i]).join("+")}=${tr(BA6)}\) ✓ equal. (c) \((A+B)^2=A^2+AB+BA+B^2\) (the order of each product kept), so the difference is \(AB+BA-2AB=BA-AB=${M(BA6)}-${M(AB6)}=${M(add([1, -1], [BA6, AB6]))}\). Check with \(A+B=${M(S6)}\): \((A+B)^2=${M(sq(S6))}\), \(A^2=${M(sq(A6))}\), \(B^2=${M(sq(B6))}\), and \((A+B)^2-A^2-2AB-B^2=${M(Dif)}\) ✓.`,
    F.prod(A6, B6, 0, 0)),
  W(4, 9, S`A \(3\times3\) matrix \(A\) has \(A(1,0,0)=(1,2,3)\), \(A(1,1,0)=(2,2,4)\), \(A(1,1,1)=(2,3,5)\). (a) Find the columns of \(A\) and write \(A\). [3] (b) Solve \(A\vec x=(2,3,5)\) by reducing \([\,A\mid\vec b\,]\) and write the answer in vector form. [3] (c) Show that \(A\vec x=(1,0,0)\) has no solution, and give the condition on \(\vec b\) for \(A\vec x=\vec b\) to be consistent. [2] (d) Which relation between the columns does (b) reveal? [1]`,
    S`(a) \(\vec a_1=A(1,0,0)=(1,2,3)\); \(\vec a_2=A(1,1,0)-A(1,0,0)=(1,0,1)\); \(\vec a_3=A(1,1,1)-A(1,1,0)=(0,1,1)\). \(A=${M(A4)}\). Check: \(${prodS(A4, [1, 1, 1])}\) ✓. (b) ${stepsLine(aug(A4, [2, 3, 5]))} \(x_3=t\): \(x_1=\tfrac32-\tfrac t2\), \(x_2=\tfrac12+\tfrac t2\). With \(t=1+2s\) this is \(\vec x=(1,1,1)+s(-1,1,2)\). Check: \(${prodS(A4, [-1, 1, 2])}\) ✓. (c) Row 3 of \(A\) is row 1 + row 2, so every \(A\vec x\) has \(b_3=b_1+b_2\); \((1,0,0)\) has \(0\ne1+0\). Reduction: ${stepsLine(aug(A4, [1, 0, 0]), { jordan: false })} The last row reads \(0=-1\). (d) \((-1,1,2)\) solves \(A\vec x=\vec 0\): \(-\vec a_1+\vec a_2+2\vec a_3=\vec 0\), i.e. \(\vec a_1=\vec a_2+2\vec a_3\).`,
    F.row([[[["?", "?", "?"], ["?", "?", "?"], ["?", "?", "?"]], { label: "A" }], [[[1], [1], [0]], { label: "(1, 1, 0)" }], "=", [[[2], [2], [4]], {}]])),
  W(7, 9, S`\(A=${M(A7)}\). (a) Show that \(A^2=5A-6I\). [2] (b) Use (a) to write \(A^3\), \(A^4\) and \(A^5\) as \(aA+bI\), and find \(A^5\). [4] (c) Show that \((A-2I)(A-3I)=0\) by multiplying, and explain how it follows from (a). [2] (d) Check your \(A^3\) by multiplying \(A\cdot A^2\). [1]`,
    S`(a) \(A^2=${M(A7)}${M(A7)}=${M(sq(A7))}\) and \(5A-6I=${M(add([5], [A7]))}-${M([[6, 0], [0, 6]])}=${M(add([5, -6], [A7, I2]))}\) ✓. (b) Multiply by \(A\) and replace \(A^2\): \(A^3=5A^2-6A=5(5A-6I)-6A=19A-30I\); \(A^4=19A^2-30A=19(5A-6I)-30A=65A-114I\); \(A^5=65A^2-114A=65(5A-6I)-114A=211A-390I\). So \(A^5=${M(add([211], [A7]))}-${M([[390, 0], [0, 390]])}=${M(P7)}\). (c) \(A-2I=${M(add([1, -2], [A7, I2]))}\), \(A-3I=${M(add([1, -3], [A7, I2]))}\), product \(${M(mul(add([1, -2], [A7, I2]), add([1, -3], [A7, I2])))}\). Since \(A\) commutes with \(I\), \((A-2I)(A-3I)=A^2-5A+6I\), which is \(0\) by (a). (d) \(A\cdot A^2=${M(A7)}${M(sq(A7))}=${M(mul(A7, sq(A7)))}\) and \(19A-30I=${M(add([19, -30], [A7, I2]))}\) ✓.`,
    F.mat(A7, { label: "A" })),
];
