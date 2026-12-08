// LINALG1 chapter 7 — exam-length long-answer questions (2026-12 upgrade): 9–10 marks, linked parts, every reduction
// written out (stepsLine). Appended to WRITTEN in written.mjs (inserted by prompt, so the older questions stay).
// A 4×5 map with kernel, range and all four dimensions; a map rebuilt from three images that turns out singular; an
// inverse through a composite; an eigenbasis used for [T]_B and a power. Every value is checked; data appear nowhere else.
import { F } from "./bank/gen7.mjs";
import { am, stepsLine, mmul, inverse } from "./bank/la.mjs";
import { info, coords, T, mulv } from "./xk7.mjs";

const S = String.raw;
const TT = { 3: "7.3 The Standard Matrix", 5: "7.5 Composition and Inverse Transformations", 6: "7.6 Kernel and Range; One-to-One and Onto", 7: "7.7 The Matrix of a Transformation Relative to a Basis" };
const D = (s) => s.replace(/\\\(|\\\)/g, "$");
const W = (t, points, prompt, feedback, fig) => ({ topic: TT[t], difficulty: "hard", points, prompt: D(prompt), feedback: D(feedback), kind: "long_answer", answer: null, choices: null, fig });
const must = (ok, msg) => { if (!ok) throw new Error(`written7x: ${msg}`); };
const same = (a, b) => a.length === b.length && a.every((x, i) => Math.abs(x - b[i]) < 1e-9);
const comb = (cs, vs) => vs[0].map((_, i) => vs.reduce((s, u, k) => s + cs[k] * u[i], 0));
const vt = (x) => `(${x.join(",")})`;
const M = (m) => am(m, false);
const C = (x) => am(x.map((t) => [t]), false);
const aug = (A, B) => A.map((r, i) => [...r, ...(Array.isArray(B[0]) ? B[i] : [B[i]])]);
const prodS = (A, x) => S`${M(A)}${C(x)}=${C(mulv(A, x))}`;
const I3 = [[1, 0, 0], [0, 1, 0], [0, 0, 1]];

// 7.6: a 4×5 map
const A6 = [[1, -1, 0, 2, 1], [2, -2, 1, 5, 3], [0, 0, 1, 1, 2], [1, -1, 1, 3, 3]], I6 = info(A6), b6 = [2, 5, 3, 5], p6 = [0, 0, -1, 0, 2];
must(I6.rank === 3 && same(I6.piv, [0, 2, 4]) && I6.nul.length === 2 && same(A6[3], comb([1, 1], [A6[0], A6[2]])), "7.6a");
must(T(A6).every((c) => c[0] + c[2] - c[3] === 0) && b6[0] + b6[2] - b6[3] === 0 && same(mulv(A6, p6), b6), "7.6b");
// 7.3: a map from three images
const X3 = [[1, 1, 0], [0, 1, 1], [1, 2, 2]], A3 = [[1, 2, -1], [0, 1, 1], [1, 3, 0]], Y3 = X3.map((x) => mulv(A3, x));
must(same(Y3.flat(), [3, 1, 4, 1, 2, 3, 3, 4, 7]) && info(T(X3)).rank === 3 && info(A3).rank === 2, "7.3a");
const k3 = info(A3).nul[0];
must(same(k3, [3, -1, 1]) && T(A3).every((c) => c[0] + c[1] - c[2] === 0), "7.3b");
// 7.5: composite and inverse
const A5 = [[1, 2, 1], [0, 1, 1], [1, 2, 2]], B5 = [[1, 0, 1], [0, 1, 0], [0, 0, 1]], BA = mmul(B5, A5);
must(same(inverse(A5).flat(), [0, -2, 1, 1, 1, -1, -1, 0, 1]) && same(inverse(B5).flat(), [1, 0, -1, 0, 1, 0, 0, 0, 1]), "7.5a");
must(same(inverse(BA).flat(), mmul(inverse(A5), inverse(B5)).flat()) && same(mulv(BA, [-1, 1, 1]), [5, 2, 3]), "7.5b");
// 7.7: an eigenbasis
const P7 = [[1, 0, 1], [1, 1, 1], [0, 1, 1]], A7 = [[1, 1, -1], [2, 0, -1], [2, -2, 1]], lam = [2, -1, 1], x7 = [3, 4, 2];
must(T(P7).every((b, j) => same(mulv(A7, b), b.map((t) => lam[j] * t))), "7.7a");
const c7 = coords(T(P7), x7);
must(same(c7, [2, 1, 1]) && same(mulv(A7, x7), [5, 4, 0]) && same(comb([4, -1, 1], T(P7)), [5, 4, 0]), "7.7b");
let y7 = x7; for (let i = 0; i < 5; i++) y7 = mulv(A7, y7);
must(same(y7, [65, 64, 0]) && same(comb([64, -1, 1], T(P7)), y7), "7.7c");

export const WX = [
  W(6, 10, S`\(T:\mathbb R^5\to\mathbb R^4\), \(T(\vec x)=A\vec x\) with \(A=${M(A6)}\). (a) Find a basis of \(\ker T\). [3] (b) Find a basis of the range of \(T\) and one linear equation that describes it. [3] (c) State \(\dim\ker T\), \(\operatorname{rank}A\), \(\dim\operatorname{Row}A\) and \(\dim\operatorname{Null}A^{T}\), and check both rank–nullity equations. [2] (d) Show that \(\vec b=${vt(b6)}\) is in the range and find one \(\vec x\) with \(T(\vec x)=\vec b\). [2]`,
    S`(a) ${stepsLine(A6, { aug: false })} Pivots in columns 1, 3, 5; \(x_2=s\), \(x_4=t\) free: \(x_1=s-2t\), \(x_3=-t\), \(x_5=0\). \(\ker T=\operatorname{span}\{${I6.nul.map(vt).join(",\\ ")}\}\). Check: \(${prodS(A6, I6.nul[1])}\) ✓. (b) Range \(=\operatorname{span}\{${[0, 2, 4].map((j) => vt(T(A6)[j])).join(",\\ ")}\}\) (pivot columns of \(A\)). Row 4 = row 1 + row 3, so every \(A\vec x\) has \(b_4=b_1+b_3\): the range is \(b_1+b_3-b_4=0\). Check column 5: \(1+2-3=0\) ✓. (c) \(\dim\ker T=2\), \(\operatorname{rank}A=\dim\operatorname{Row}A=3\), \(\dim\operatorname{Null}A^{T}=4-3=1\) (spanned by \((1,0,1,-1)\)). \(3+2=5\) ✓, \(3+1=4\) ✓. (d) \(2+3-5=0\) ✓. ${stepsLine(aug(A6, b6))} With \(s=t=0\): \(\vec x=${vt(p6)}\). Check: \(${prodS(A6, p6)}\) ✓.`,
    F.mat(A6, { label: "A (4 × 5)" })),
  W(3, 9, S`\(T:\mathbb R^3\to\mathbb R^3\) is linear with \(T${vt(X3[0])}=${vt(Y3[0])}\), \(T${vt(X3[1])}=${vt(Y3[1])}\), \(T${vt(X3[2])}=${vt(Y3[2])}\). (a) Find the standard matrix \(A\) by reducing \([\,X^{T}\mid Y^{T}\,]\). [4] (b) Find a basis of \(\ker T\). [2] (c) Find an equation of the range. [2] (d) Is \(T\) one-to-one? onto? [1]`,
    S`(a) \(AX=Y\) with the inputs as the columns of \(X\) and the images as the columns of \(Y\); transpose: \(X^{T}A^{T}=Y^{T}\). ${stepsLine(aug(X3, Y3), { cols: 3 })} The right block is \(A^{T}\): \(A=${M(A3)}\). Check: \(${prodS(A3, X3[2])}\) ✓. (b) ${stepsLine(A3, { aug: false })} \(x_3=t\) free: \(\ker T=\operatorname{span}\{${vt(k3)}\}\). Check: \(${prodS(A3, k3)}\) ✓. (c) Row 3 of \(A\) = row 1 + row 2, so the range is \(b_1+b_2-b_3=0\). Check on the images: \(3+1-4=0\), \(1+2-3=0\), \(3+4-7=0\) ✓. (d) Rank 2: neither one-to-one (nonzero kernel) nor onto.`,
    F.row([[T(X3), { label: "X" }], "→", [T(Y3), { label: "Y" }]])),
  W(5, 9, S`\(T(\vec x)=A\vec x\) and \(S(\vec x)=B\vec x\) on \(\mathbb R^3\) with \(A=${M(A5)}\), \(B=${M(B5)}\). (a) Find \(A^{-1}\) by reducing \([\,A\mid I\,]\). [3] (b) Find the matrix of \(S\circ T\). [1] (c) Find \((S\circ T)^{-1}\) as \(A^{-1}B^{-1}\) and check it against \([S\circ T]\). [3] (d) Solve \((S\circ T)(\vec x)=(5,2,3)\). [2]`,
    S`(a) ${stepsLine(aug(A5, I3), { cols: 3 })} \(A^{-1}=${M(inverse(A5))}\). (b) \([S\circ T]=BA=${M(B5)}${M(A5)}=${M(BA)}\) (first \(T\), so \(A\) is on the right). (c) \(B\) adds row 3 to row 1, so \(B^{-1}=${M(inverse(B5))}\) (subtract it back). \((S\circ T)^{-1}=A^{-1}B^{-1}=${M(inverse(A5))}${M(inverse(B5))}=${M(inverse(BA))}\). Check: \(${M(BA)}${M(inverse(BA))}=${M(I3)}\) ✓. (d) \(\vec x=(S\circ T)^{-1}${C([5, 2, 3])}=${C([-1, 1, 1])}\). Check: \(${prodS(BA, [-1, 1, 1])}\) ✓.`,
    F.row([[B5, { label: "B" }], [A5, { label: "A" }]])),
  W(7, 10, S`\(T(\vec x)=A\vec x\) with \(A=${M(A7)}\) and \(\mathcal B=\{${T(P7).map(vt).join(",\\ ")}\}\). (a) Show that each vector of \(\mathcal B\) is an eigenvector of \(A\). [3] (b) Write \([T]_{\mathcal B}\). [1] (c) For \(\vec x=${vt(x7)}\), find \([\vec x]_{\mathcal B}\) by reducing an augmented matrix, then \([T(\vec x)]_{\mathcal B}\), and rebuild \(T(\vec x)\). [4] (d) Find \(A^5\vec x\) without multiplying \(A\) five times. [2]`,
    S`(a) \(${prodS(A7, T(P7)[0])}=2\vec b_1\); \(${prodS(A7, T(P7)[1])}=-\vec b_2\); \(${prodS(A7, T(P7)[2])}=\vec b_3\). (b) \([T]_{\mathcal B}=${M([[2, 0, 0], [0, -1, 0], [0, 0, 1]])}\) (column \(j\) is \([T(\vec b_j)]_{\mathcal B}\)). (c) ${stepsLine(aug(P7, x7))} \([\vec x]_{\mathcal B}=(2,1,1)\); check \(2(1,1,0)+(0,1,1)+(1,1,1)=(3,4,2)\) ✓. \([T(\vec x)]_{\mathcal B}=${M([[2, 0, 0], [0, -1, 0], [0, 0, 1]])}${C([2, 1, 1])}=${C([4, -1, 1])}\), so \(T(\vec x)=4(1,1,0)-(0,1,1)+(1,1,1)=(5,4,0)\); directly \(${prodS(A7, x7)}\) ✓. (d) \([A^5\vec x]_{\mathcal B}=D^5[\vec x]_{\mathcal B}=(2^5\cdot2,\ (-1)^5\cdot1,\ 1)=(64,-1,1)\), so \(A^5\vec x=64(1,1,0)-(0,1,1)+(1,1,1)=(65,64,0)\).`,
    F.mat(P7, { label: "P = [b₁ b₂ b₃]" })),
];
