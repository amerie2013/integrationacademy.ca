// LINALG1 chapter 7 worksheets — exam-level Level 3 problems with full matrix-form solutions (2026-12 upgrade).
// Two per topic replace two older Level 3 problems: ranges and preimages of 3×4 maps, a parameter that decides
// none / one / infinitely many preimages, maps rebuilt from non-standard images, a reflection in a plane of ℝ³,
// composite reflections, inverses by [A | I], 4×6 kernels and ranges with all four dimensions, [T]_B by P⁻¹AP, and an
// eigenbasis used for powers. Every displayed matrix is computed and checked; the data appear nowhere else.
import { S } from "./wkit.mjs";
import { am, steps, autoPlan, mmul, inverse, inverseQ, tq } from "../bank/la.mjs";
import { matSvg } from "./fig2.mjs";
import { svgT } from "./figT.mjs";
import { sqMap, ptMap, shapeMap } from "./fig7.mjs";
import { M, vt, T, info, red, coords, mulv } from "../xk7.mjs";

const must = (ok, msg) => { if (!ok) throw new Error(`l3_7: ${msg}`); };
const same = (a, b) => a.length === b.length && a.every((x, i) => Math.abs(x - b[i]) < 1e-9);
const comb = (cs, vs) => vs[0].map((_, i) => vs.reduce((s, u, k) => s + cs[k] * u[i], 0));
const L3 = (q, ans, sol, fig) => ({ level: 3, space: 7, q, ans, sol, fig });
const cv = (x) => M(x.map((t) => [t]));
const aug = (A, b) => A.map((r, i) => [...r, ...(Array.isArray(b[0]) ? b[i] : [b[i]])]);
const augS = (A, b, intro, cols = A[0].length) => steps(aug(A, b), autoPlan(aug(A, b), { cols }), { intro }).steps;
const prodS = (A, x) => S`${M(A)}${cv(x)}=${cv(mulv(A, x))}`;
const QM = (A) => M(A.map((r) => r.map(tq)));
const MS = (A) => svgT(matSvg(A, [], false), 4.6);

// ================= 7.1 =================
const A1 = [[1, -1, 2, 0], [2, 1, 1, 3], [1, 2, -1, 3]], b1 = [1, 5, 4];
must(same(A1[2], comb([-1, 1], [A1[0], A1[1]])) && b1[2] === b1[1] - b1[0], "7.1a");
const I1 = info(aug(A1, b1));
must(I1.rank === 2 && same(I1.piv, [0, 1]), "7.1a rank");
const p1 = [I1.R[0][4], I1.R[1][4], 0, 0], n1 = info(A1).nul;
must(same(mulv(A1, p1), b1) && n1.length === 2 && n1.every((x) => same(mulv(A1, x), [0, 0, 0])), "7.1a sol");
// 7.1 B: [A | b] with a parameter; last row [0 0 k²−4 | k−2]
const A2 = (k) => [[1, 2, -1], [2, 5, 1], [1, 3, k * k - 2]], b2 = (k) => [1, 3, k];
must([-3, -2, 0, 1, 2, 3].every((k) => { const R = info(aug(A2(k), b2(k))), r = info(A2(k)).rank; return k === 2 ? r === 2 && R.rank === 2 : k === -2 ? r === 2 && R.rank === 3 : r === 3; }), "7.1b");
const I2 = info(aug(A2(2), b2(2))), x20 = coords(T(A2(-1)), b2(-1));
must(same(x20, [6, -2, 1]), "7.1b sols");
const p2 = [I2.R[0][3], I2.R[1][3], 0], n2 = info(A2(2)).nul[0];
must(same(mulv(A2(2), p2), b2(2)) && same(mulv(A2(2), n2), [0, 0, 0]), "7.1b k=2");

// ================= 7.2 =================
const X3 = [[1, 1, 1], [0, 1, 1], [0, 0, 1]], Y3 = [[2, 1, 3], [1, 1, 1], [1, 0, -1]];
const A3 = T([comb([1, -1, 0], Y3), comb([0, 1, -1], Y3), Y3[2]]);
must(same(A3.flat(), [1, 0, 1, 0, 1, 0, 2, 2, -1]) && X3.every((x, i) => same(mulv(A3, x), Y3[i])), "7.2a");
must(same(coords(X3, [3, -1, 2]), [3, -4, 3]) && same(comb([3, -4, 3], Y3), [5, -1, 2]) && same(mulv(A3, [3, -1, 2]), [5, -1, 2]), "7.2a use");
const T4 = (a, x) => [x[0] + (a - 1) * x[1] ** 2, 2 * x[1] - x[2] + a * a - 3 * a + 2, a * x[2]];
must([1, 2].every((a) => a * a - 3 * a + 2 === 0) && same(T4(2, [0, 2, 0]), [4, 4, 0]) && same(T4(2, [0, 1, 0]), [1, 2, 0]), "7.2b");

// ================= 7.3 =================
const n5 = [1, -1, 2], A5x3 = [[2, 1, -2], [1, 2, 2], [-2, 2, -1]]; // 3·A
must(A5x3.every((r, i) => r.every((x, j) => x === 3 * (i === j ? 1 : 0) - n5[i] * n5[j])), "7.3a");
must(same(mulv(A5x3, n5), n5.map((t) => -3 * t)) && same(mmul(A5x3, A5x3).flat(), [9, 0, 0, 0, 9, 0, 0, 0, 9]) && same(mulv(A5x3, [1, 1, 1]), [1, 5, -1]), "7.3a checks");
const X6 = [[2, 1], [3, 2]], Y6 = [[1, 4, 3], [2, 5, 4]], A6 = mmul(T(Y6), inverse(T(X6)));
must(same(A6.flat(), [0, 1, 3, -2, 2, -1]) && X6.every((x, i) => same(mulv(A6, x), Y6[i])), "7.3b");
must(T(A6).every((c) => c[0] + 2 * c[1] - 3 * c[2] === 0) && info(A6).rank === 2, "7.3b range");

// ================= 7.4 =================
const ref = ([a, b]) => [[(a * a - b * b) / (a * a + b * b), (2 * a * b) / (a * a + b * b)], [(2 * a * b) / (a * a + b * b), (b * b - a * a) / (a * a + b * b)]];
const R1 = ref([2, 1]), R2 = ref([1, 3]);
must(same(R1.flat(), [3 / 5, 4 / 5, 4 / 5, -3 / 5]) && same(R2.flat(), [-4 / 5, 3 / 5, 3 / 5, 4 / 5]), "7.4a");
must(same(mmul(R2, R1).flat(), [0, -1, 1, 0]) && same(mmul(R1, R2).flat(), [0, 1, -1, 0]), "7.4a comp");
const A8 = [[3, 1], [2, 3]];
must(same(mulv(A8, [1, 1]), [4, 5]) && same(mulv(A8, [1, 2]), [5, 8]) && A8[0][0] * A8[1][1] - A8[0][1] * A8[1][0] === 7, "7.4b");

// ================= 7.5 =================
const A9 = [[1, 1, 0], [0, 1, 2], [1, 0, 1]], A9i = inverseQ(A9);
must(same(mmul(A9, inverse(A9)).flat(), [1, 0, 0, 0, 1, 0, 0, 0, 1]) && same(mulv(A9, [1, 1, -1]), [2, -1, 0]), "7.5a");
const S10 = [[1, 1, 0], [0, 1, -1]], T10 = [[1, 0], [1, 1], [2, 1]], ST = mmul(S10, T10), TS = mmul(T10, S10);
must(same(ST.flat(), [2, 1, -1, 0]) && same(inverse(ST).flat(), [0, -1, 1, 2]) && info(TS).rank === 2 && same(TS[2], comb([1, 1], [TS[0], TS[1]])), "7.5b");

// ================= 7.6 =================
const A11 = (k) => [[1, 2, 1, 0], [2, 4, 3, 1], [1, 2, k, k * k - 3]];
must([2, -1].every((k) => info(A11(k)).rank === 2) && [0, 1, 3, -2].every((k) => info(A11(k)).rank === 3), "7.6a");
const K2 = info(A11(2)).nul, K0 = info(A11(0)).nul;
must(K2.length === 2 && K0.length === 1 && [...K2.map((x) => mulv(A11(2), x)), mulv(A11(0), K0[0])].every((y) => same(y, [0, 0, 0])), "7.6a ker");
const A12 = [[1, 2, 0, 1, 3, 0], [2, 4, 1, 3, 7, 1], [0, 0, 1, 1, 1, 1], [1, 2, 1, 2, 4, 2]], I12 = info(A12);
must(I12.rank === 3 && same(I12.piv, [0, 2, 5]) && I12.nul.length === 3 && T(A12).every((c) => -2 * c[0] + c[1] - c[2] === 0), "7.6b");

// ================= 7.7 =================
const A13 = [[1, 0, 1], [1, 1, 0], [0, 2, 1]], P13 = [[1, 0, 0], [0, 1, 0], [1, 1, 1]], B13 = mmul(mmul(inverse(P13), A13), P13);
must(same(inverse(P13).flat(), [1, 0, 0, 0, 1, 0, -1, -1, 1]) && same(B13.flat(), [2, 1, 1, 1, 1, 0, -2, 1, 0]), "7.7a");
const x13 = [2, 1, 3], c13 = coords(T(P13), x13), d13 = mulv(B13, c13);
must(same(comb(d13, T(P13)), mulv(A13, x13)), "7.7a use");
const P14 = [[1, 1], [2, 1]], A14 = mmul(mmul(P14, [[2, 0], [0, -1]]), inverse(P14));
must(same(A14.flat(), [-4, 3, -6, 5]) && same(coords(T(P14), [3, 5]), [2, 1]), "7.7b");
let y14 = [3, 5]; for (let i = 0; i < 6; i++) y14 = mulv(A14, y14);
must(same(y14, [129, 257]), "7.7b power");

export const L3P = {
  "7.1": [
    L3(S`\(T:\mathbb R^4\to\mathbb R^3\), \(T(\vec x)=A\vec x\), \(A=${M(A1)}\). (a) Show that the range of \(T\) is a plane and find its equation. (b) Show that \(\vec b=${vt(b1)}\) is in the range. (c) Find every \(\vec x\) with \(T(\vec x)=\vec b\).`,
      S`(a) \(b_1-b_2+b_3=0\) (row 3 = row 2 − row 1); (b) \(1-5+4=0\); (c) \(\vec x=${vt(p1)}+s${vt(n1[0])}+t${vt(n1[1])}\)`,
      [S`(a) Row 3 of \(A\) is row 2 minus row 1: \(${vt(A1[1])}-${vt(A1[0])}=${vt(A1[2])}\). Reducing \([\,A\mid\vec b\,]\) with \(R_2\to R_2-2R_1\), \(R_3\to R_3-R_1\), \(R_3\to R_3-R_2\) leaves the last row \([\,0\ 0\ 0\ 0\mid b_3-b_2+b_1\,]\).`,
        S`Two pivots, so the range \(\operatorname{Col}A\) is 2-dimensional: the plane \(b_1-b_2+b_3=0\) in \(\mathbb R^3\). Check with column 1: \(1-2+1=0\) ✓; column 4: \(0-3+3=0\) ✓.`,
        S`(b) \(1-5+4=0\), so \(\vec b\) is in the range.`, ...augS(A1, b1, S`(c) Reduce \([\,A\mid\vec b\,]\)`),
        S`\(x_3=s\), \(x_4=t\) free: \(\vec x=${vt(p1)}+s${vt(n1[0])}+t${vt(n1[1])}\).`,
        S`Check: \(${prodS(A1, p1)}\) ✓ and \(${prodS(A1, n1[0])}\) ✓, \(${prodS(A1, n1[1])}\) ✓.`],
      MS(A1)),
    L3(S`\(A=${M([[1, 2, -1], [2, 5, 1], [1, 3, "k^2-2"]])}\) and \(\vec b=(1,\ 3,\ k)\). (a) Find every \(k\) for which \(T(\vec x)=\vec b\) has no solution, exactly one, or infinitely many. (b) For \(k=2\), find all solutions. (c) For \(k=-1\), find the solution and check it.`,
      S`(a) none for \(k=-2\), infinitely many for \(k=2\), one otherwise; (b) \(\vec x=${vt(p2)}+t${vt(n2)}\); (c) \(${vt(x20)}\)`,
      [S`Reduce \([\,A\mid\vec b\,]\): \[${am([[1, 2, -1, 1], [2, 5, 1, 3], [1, 3, "k^2-2", "k"]])}\xrightarrow[R_3\to R_3-R_1]{R_2\to R_2-2R_1}${am([[1, 2, -1, 1], [0, 1, 3, 1], [0, 1, "k^2-1", "k-1"]])}\xrightarrow{R_3\to R_3-R_2}${am([[1, 2, -1, 1], [0, 1, 3, 1], [0, 0, "k^2-4", "k-2"]])}\]`,
        S`(a) Last row: \((k-2)(k+2)\,x_3=k-2\). If \(k\ne\pm2\): a pivot in every column, exactly one solution. If \(k=2\): the row is \([\,0\ 0\ 0\mid0\,]\), \(x_3\) free: infinitely many. If \(k=-2\): \([\,0\ 0\ 0\mid-4\,]\): no solution.`,
        ...augS(A2(2), b2(2), S`(b) \(k=2\): reduce \([\,A\mid\vec b\,]\) fully`),
        S`\(x_3=t\): \(\vec x=${vt(p2)}+t${vt(n2)}\). Check: \(${prodS(A2(2), p2)}\) ✓, \(${prodS(A2(2), n2)}\) ✓.`,
        ...augS(A2(-1), b2(-1), S`(c) \(k=-1\): reduce \([\,A\mid\vec b\,]\)`),
        S`Check: \(${prodS(A2(-1), x20)}\) ✓.`]),
  ],
  "7.2": [
    L3(S`\(T:\mathbb R^3\to\mathbb R^3\) is linear with \(T(1,1,1)=${vt(Y3[0])}\), \(T(0,1,1)=${vt(Y3[1])}\), \(T(0,0,1)=${vt(Y3[2])}\). (a) Find \(T(\vec e_1)\), \(T(\vec e_2)\), \(T(\vec e_3)\). (b) Write the standard matrix \(A\). (c) Find \(T(3,-1,2)\) two ways: from a combination of the given inputs, and with \(A\).`,
      S`(a) \((1,0,2)\), \((0,1,2)\), \((1,0,-1)\); (b) \(A=${M(A3)}\); (c) \((5,-1,2)\)`,
      [S`(a) \(\vec e_3=(0,0,1)\): \(T(\vec e_3)=${vt(Y3[2])}\). \(\vec e_2=(0,1,1)-(0,0,1)\): \(T(\vec e_2)=${vt(Y3[1])}-${vt(Y3[2])}=(0,1,2)\). \(\vec e_1=(1,1,1)-(0,1,1)\): \(T(\vec e_1)=${vt(Y3[0])}-${vt(Y3[1])}=(1,0,2)\).`,
        S`(b) The columns are \(T(\vec e_1),T(\vec e_2),T(\vec e_3)\): \(A=${M(A3)}\). Check: \(${prodS(A3, X3[0])}\) ✓.`,
        ...augS(T(X3), [3, -1, 2], S`(c) Solve \(a(1,1,1)+b(0,1,1)+c(0,0,1)=(3,-1,2)\)`),
        S`\(a=3\), \(b=-4\), \(c=3\). By linearity \(T(3,-1,2)=3${vt(Y3[0])}-4${vt(Y3[1])}+3${vt(Y3[2])}=(6-4+3,\ 3-4+0,\ 9-4-3)=(5,-1,2)\).`,
        S`With the matrix: \(${prodS(A3, [3, -1, 2])}\) ✓ (same answer).`]),
    L3(S`\(T(x_1,x_2,x_3)=\big(x_1+(a-1)x_2^2,\ \ 2x_2-x_3+a^2-3a+2,\ \ a\,x_3\big)\). (a) Find every \(a\) for which \(T\) is linear. (b) For that \(a\), write \(T(\vec x)=A\vec x\). (c) For \(a=2\), show that \(T(2\vec e_2)\ne2T(\vec e_2)\).`,
      S`(a) \(a=1\) only; (b) \(A=${M([[1, 0, 0], [0, 2, -1], [0, 0, 1]])}\); (c) \(T(0,2,0)=(4,4,0)\ne(2,4,0)\)`,
      [S`A linear map sends \(\vec 0\) to \(\vec 0\): \(T(\vec 0)=(0,\ a^2-3a+2,\ 0)\), so \(a^2-3a+2=(a-1)(a-2)=0\): \(a=1\) or \(a=2\).`,
        S`It has no squared terms: the \(x_2^2\) coefficient \(a-1\) must be 0, so \(a=1\). This rejects \(a=2\).`,
        S`(b) \(a=1\): \(T(\vec x)=(x_1,\ 2x_2-x_3,\ x_3)=${M([[1, 0, 0], [0, 2, -1], [0, 0, 1]])}\vec x\), a matrix map, hence linear.`,
        S`(c) \(a=2\): \(T(\vec x)=(x_1+x_2^2,\ 2x_2-x_3,\ 2x_3)\). \(T(\vec e_2)=(1,2,0)\), so \(2T(\vec e_2)=(2,4,0)\), but \(T(0,2,0)=(0+4,\ 4,\ 0)=(4,4,0)\ne(2,4,0)\): not linear.`]),
  ],
  "7.3": [
    L3(S`\(T\) reflects \(\mathbb R^3\) in the plane \(x_1-x_2+2x_3=0\). (a) Find the standard matrix \(A\) from \(T(\vec x)=\vec x-2\dfrac{\vec x\cdot\vec n}{\vec n\cdot\vec n}\vec n\). (b) Check that \(A\vec n=-\vec n\) and \(A^2=I\). (c) Find \(T(1,1,1)\).`,
      S`(a) \(A=\tfrac13${M(A5x3)}\); (c) \(\left(\tfrac13,\tfrac53,-\tfrac13\right)\)`,
      [S`\(\vec n=(1,-1,2)\), \(\vec n\cdot\vec n=6\), so \(T(\vec x)=\vec x-\tfrac13(\vec x\cdot\vec n)\vec n\).`,
        S`(a) \(T(\vec e_1)=(1,0,0)-\tfrac13(1)(1,-1,2)=\tfrac13(2,1,-2)\); \(T(\vec e_2)=(0,1,0)-\tfrac13(-1)(1,-1,2)=\tfrac13(1,2,2)\); \(T(\vec e_3)=(0,0,1)-\tfrac13(2)(1,-1,2)=\tfrac13(-2,2,-1)\).`,
        S`\(A=\tfrac13${M(A5x3)}\).`,
        S`(b) \(A\vec n=\tfrac13${prodS(A5x3, n5)}=-\vec n\) ✓ (the normal flips). \(A^2=\tfrac19${M(A5x3)}${M(A5x3)}=\tfrac19${M([[9, 0, 0], [0, 9, 0], [0, 0, 9]])}=I\) ✓ (reflecting twice is the identity).`,
        S`(c) \(T(1,1,1)=\tfrac13${prodS(A5x3, [1, 1, 1])}\), i.e. \(\left(\tfrac13,\tfrac53,-\tfrac13\right)\). Check: the midpoint \(\left(\tfrac23,\tfrac43,\tfrac13\right)\) satisfies \(\tfrac23-\tfrac43+\tfrac23=0\) ✓.`],
      MS(A5x3)),
    L3(S`\(T:\mathbb R^2\to\mathbb R^3\) is linear with \(T(2,1)=${vt(Y6[0])}\) and \(T(3,2)=${vt(Y6[1])}\). (a) Find the standard matrix \(A\) by reducing \([\,X^{T}\mid Y^{T}\,]\). (b) Is \(T\) one-to-one? (c) Find an equation of the range.`,
      S`(a) \(A=${M(A6)}\); (b) yes (rank 2); (c) \(x_1+2x_2-3x_3=0\)`,
      [S`\(AX=Y\) with \(X=${M(T(X6))}\) (inputs as columns) and \(Y=${M(T(Y6))}\). Transpose: \(X^{T}A^{T}=Y^{T}\).`,
        ...augS(X6, Y6, S`(a) Reduce \([\,X^{T}\mid Y^{T}\,]\)`, 2),
        S`The right block is \(A^{T}\): \(A=${M(A6)}\). Check: \(${prodS(A6, X6[0])}\) ✓, \(${prodS(A6, X6[1])}\) ✓.`,
        ...red(A6, "(b) Row reduce A"), S`A pivot in both columns: \(\ker T=\{\vec 0\}\), so \(T\) is one-to-one.`,
        S`(c) The range is the plane through \(\vec 0\) spanned by the columns \((0,3,2)\) and \((1,-2,-1)\). Normal: \((0,3,2)\times(1,-2,-1)=(-3+4,\ 2-0,\ 0-3)=(1,2,-3)\).`,
        S`Equation \(x_1+2x_2-3x_3=0\). Check: \(0+6-6=0\) ✓, \(1-4+3=0\) ✓, and \((1,4,3)\): \(1+8-9=0\) ✓.`]),
  ],
  "7.4": [
    L3(S`\(F_1\) reflects \(\mathbb R^2\) in the line through \((2,1)\) and \(F_2\) in the line through \((1,3)\). (a) Find both matrices. (b) Show that \(F_2\circ F_1\) is a rotation and find its angle. (c) Find the matrix of \(F_1\circ F_2\) and explain how it relates to (b).`,
      S`(a) \(\tfrac15${M([[3, 4], [4, -3]])}\), \(\tfrac15${M([[-4, 3], [3, 4]])}\); (b) \(${M([[0, -1], [1, 0]])}\), \(90^\circ\); (c) \(${M([[0, 1], [-1, 0]])}\), \(-90^\circ\), the inverse`,
      [S`Reflection in the line through \((a,b)\): \(\dfrac1{a^2+b^2}${M([["a^2-b^2", "2ab"], ["2ab", "b^2-a^2"]])}\).`,
        S`(a) \((2,1)\): \(F_1=\tfrac15${M([[3, 4], [4, -3]])}\). \((1,3)\): \(F_2=\tfrac1{10}${M([[-8, 6], [6, 8]])}=\tfrac15${M([[-4, 3], [3, 4]])}\).`,
        S`(b) \(F_2F_1=\tfrac1{25}${M([[-4, 3], [3, 4]])}${M([[3, 4], [4, -3]])}=\tfrac1{25}${M([["-12+12", "-16-9"], ["9+16", "12-12"]])}=${M([[0, -1], [1, 0]])}\).`,
        S`This is \(R_\theta\) with \(\cos\theta=0\), \(\sin\theta=1\): rotation by \(90^\circ\) (twice the \(45^\circ\) angle between the lines: \(\tan(\beta-\alpha)=\tfrac{3-1/2}{1+3/2}=1\)).`,
        S`(c) \(F_1F_2=\tfrac1{25}${M([[3, 4], [4, -3]])}${M([[-4, 3], [3, 4]])}=\tfrac1{25}${M([["-12+12", "9+16"], ["-16-9", "12-12"]])}=${M([[0, 1], [-1, 0]])}\): rotation by \(-90^\circ\), the inverse of (b), since \((F_2F_1)^{-1}=F_1^{-1}F_2^{-1}=F_1F_2\).`],
      sqMap([[0, -1], [1, 0]])),
    L3(S`(a) Find the matrix \(A\) of the linear map that sends the unit square to the parallelogram with vertices \((0,0)\), \((3,2)\), \((1,3)\), \((4,5)\). (b) Find the area of the image of the triangle with vertices \((1,0)\), \((0,1)\), \((1,1)\). (c) Which point is sent to \((5,8)\)?`,
      S`(a) \(${M(A8)}\); (b) \(\tfrac72\); (c) \((1,2)\)`,
      [S`(a) \(A\vec e_1\) and \(A\vec e_2\) are the two edges from the origin: \(A=${M(A8)}\). Check: \(${prodS(A8, [1, 1])}\), the fourth vertex ✓.`,
        S`(b) \(\det A=3(3)-1(2)=7\): areas are multiplied by 7. The triangle has area \(\tfrac12\), so its image has area \(\tfrac72\).`,
        ...augS(A8, [5, 8], S`(c) Solve \(A\vec x=(5,8)\)`), S`Check: \(${prodS(A8, [1, 2])}\) ✓.`],
      sqMap(A8)),
  ],
  "7.5": [
    L3(S`\(T(\vec x)=A\vec x\) with \(A=${M(A9)}\). (a) Find the matrix of \(T^{-1}\) by reducing \([\,A\mid I\,]\). (b) Use it to find the \(\vec x\) with \(T(\vec x)=(2,-1,0)\). (c) Check (b) with \(A\).`,
      S`(a) \(${QM(A9i)}\); (b) \((1,1,-1)\)`,
      [...augS(A9, [[1, 0, 0], [0, 1, 0], [0, 0, 1]], S`(a) Reduce \([\,A\mid I\,]\)`, 3),
        S`\(A^{-1}=${QM(A9i)}\).`,
        S`(b) \(\vec x=A^{-1}${cv([2, -1, 0])}=${cv(mulv(inverse(A9), [2, -1, 0]).map((t) => Math.round(t)))}\).`,
        S`(c) \(${prodS(A9, [1, 1, -1])}\) ✓.`],
      MS(A9)),
    L3(S`\(S:\mathbb R^3\to\mathbb R^2\) has matrix \(B=${M(S10)}\) and \(T:\mathbb R^2\to\mathbb R^3\) has matrix \(C=${M(T10)}\). (a) Find the matrices of \(S\circ T\) and \(T\circ S\). (b) Show that \(S\circ T\) is invertible and find its inverse. (c) Explain why \(T\circ S\) is not invertible.`,
      S`(a) \(${M(ST)}\), \(${M(TS)}\); (b) \((S\circ T)^{-1}=${M([[0, -1], [1, 2]])}\); (c) rank 2 < 3`,
      [S`(a) \([S\circ T]=BC=${M(S10)}${M(T10)}=${M([["1+1+0", "0+1+0"], ["0+1-2", "0+1-1"]])}=${M(ST)}\).`,
        S`\([T\circ S]=CB=${M(T10)}${M(S10)}=${M(TS)}\).`,
        S`(b) \(\det(BC)=2(0)-1(-1)=1\ne0\). \((BC)^{-1}=\tfrac11${M([[0, -1], [1, 2]])}\). Check: \(${M(ST)}${M([[0, -1], [1, 2]])}=${M([[1, 0], [0, 1]])}\) ✓.`,
        ...red(TS, "(c) Row reduce CB"), S`Two pivots for a \(3\times3\) matrix (row 3 = row 1 + row 2): not invertible. In general \(T\circ S\) passes through \(\mathbb R^2\), so its range has dimension at most 2.`]),
  ],
  "7.6": [
    L3(S`\(A=${M([[1, 2, 1, 0], [2, 4, 3, 1], [1, 2, "k", "k^2-3"]])}\) and \(T(\vec x)=A\vec x\). (a) Find every \(k\) for which \(T\) is not onto \(\mathbb R^3\). (b) For \(k=2\), find a basis of \(\ker T\). (c) For \(k=0\), find a basis of \(\ker T\) and check rank–nullity.`,
      S`(a) \(k=2\) or \(k=-1\); (b) \(\{${K2.map(vt).join(",\\ ")}\}\); (c) \(\{${vt(K0[0])}\}\), \(3+1=4\)`,
      [S`\(R_2\to R_2-2R_1\): \((0,0,1,1)\). \(R_3\to R_3-R_1\): \((0,0,k-1,k^2-3)\). \(R_3\to R_3-(k-1)R_2\): \((0,0,0,\ k^2-3-k+1)=(0,0,0,\ k^2-k-2)\).`,
        S`(a) Onto needs a pivot in every row. Row 3 vanishes when \(k^2-k-2=(k-2)(k+1)=0\): not onto for \(k=2\) and \(k=-1\).`,
        ...red(A11(2), S`(b) \(k=2\): row reduce \(A\)`),
        S`\(x_2=s\), \(x_4=t\) free: \(\ker T=\operatorname{span}\{${K2.map(vt).join(",\\ ")}\}\). Check: \(${prodS(A11(2), K2[1])}\) ✓.`,
        ...red(A11(0), S`(c) \(k=0\): row reduce \(A\)`),
        S`\(x_2\) free: \(\ker T=\operatorname{span}\{${vt(K0[0])}\}\). Check: \(${prodS(A11(0), K0[0])}\) ✓. Rank 3, nullity 1: \(3+1=4\) ✓.`]),
    L3(S`\(T:\mathbb R^6\to\mathbb R^4\), \(T(\vec x)=A\vec x\), \(A=${M(A12)}\). (a) Find a basis of \(\ker T\). (b) Find a basis of the range and one equation describing it. (c) Give \(\dim\ker T\), \(\operatorname{rank}A\), \(\dim\operatorname{Null}A^{T}\); is \(T\) one-to-one? onto?`,
      S`(a) basis ${I12.nul.map((x) => `\\(${vt(x)}\\)`).join(", ")}; (b) columns 1, 3, 6 of \(A\); \(-2b_1+b_2-b_3=0\); (c) \(3,3,1\); neither`,
      [...red(A12, "(a) Row reduce A"),
        S`Pivots in columns 1, 3, 6; \(x_2,x_4,x_5\) free: \(\ker T=\operatorname{span}\{${I12.nul.map(vt).join(",\\ ")}\}\). Check: \(${prodS(A12, I12.nul[2])}\) ✓.`,
        S`(b) Range \(=\operatorname{span}\{${[0, 2, 5].map((j) => vt(T(A12)[j])).join(",\\ ")}\}\) (pivot columns of \(A\)). In \(A\), row 2 \(=2\)(row 1) + row 3, so every \(A\vec x\) has \(b_2=2b_1+b_3\): the range is \(-2b_1+b_2-b_3=0\). Check column 6: \(0+1-1=0\) ✓.`,
        S`(c) \(\dim\ker T=3\), \(\operatorname{rank}A=3\) (\(3+3=6\) ✓), \(\dim\operatorname{Null}A^{T}=4-3=1\), spanned by \((-2,1,-1,0)\).`,
        S`Not one-to-one (nonzero kernel); not onto (rank \(3<4\)).`],
      MS(I12.R)),
  ],
  "7.7": [
    L3(S`\(T(\vec x)=A\vec x\) with \(A=${M(A13)}\) and \(\mathcal B=\{(1,0,1),(0,1,1),(0,0,1)\}\). (a) Find \(P^{-1}\) by reducing \([\,P\mid I\,]\). (b) Find \([T]_{\mathcal B}=P^{-1}AP\). (c) For \(\vec x=${vt(x13)}\), find \([\vec x]_{\mathcal B}\) and \([T(\vec x)]_{\mathcal B}\), and check by rebuilding \(T(\vec x)\).`,
      S`(a) \(${M(inverse(P13))}\); (b) \(${M(B13)}\); (c) \([\vec x]_{\mathcal B}=${vt(c13)}\), \([T\vec x]_{\mathcal B}=${vt(d13)}\), \(T(\vec x)=${vt(mulv(A13, x13))}\)`,
      [...augS(P13, [[1, 0, 0], [0, 1, 0], [0, 0, 1]], S`(a) \(P=[\,\vec b_1\ \vec b_2\ \vec b_3\,]\); reduce \([\,P\mid I\,]\)`, 3),
        S`\(P^{-1}=${M(inverse(P13))}\).`,
        S`(b) \(AP=${M(A13)}${M(P13)}=${M(mmul(A13, P13))}\), so \([T]_{\mathcal B}=P^{-1}AP=${M(inverse(P13))}${M(mmul(A13, P13))}=${M(B13)}\).`,
        S`(c) \([\vec x]_{\mathcal B}=P^{-1}\vec x=${M(inverse(P13))}${cv(x13)}=${cv(c13)}\). Then \([T(\vec x)]_{\mathcal B}=${M(B13)}${cv(c13)}=${cv(d13)}\).`,
        S`Rebuild: \(T(\vec x)=P${cv(d13)}=${cv(comb(d13, T(P13)))}\). Directly: \(${prodS(A13, x13)}\) ✓.`],
      MS(B13)),
    L3(S`\(A=${M(A14)}\). (a) Show that \(\vec b_1=(1,2)\) and \(\vec b_2=(1,1)\) are eigenvectors, and find \([T]_{\mathcal B}\) for \(\mathcal B=\{\vec b_1,\vec b_2\}\). (b) Find \([\vec x]_{\mathcal B}\) for \(\vec x=(3,5)\). (c) Use (a) and (b) to find \(A^6\vec x\).`,
      S`(a) \(A\vec b_1=2\vec b_1\), \(A\vec b_2=-\vec b_2\); \([T]_{\mathcal B}=${M([[2, 0], [0, -1]])}\); (b) \((2,1)\); (c) \((129,257)\)`,
      [S`(a) \(${prodS(A14, [1, 2])}=2\vec b_1\) and \(${prodS(A14, [1, 1])}=-\vec b_2\).`,
        S`So \(T(\vec b_1)=2\vec b_1+0\vec b_2\), \(T(\vec b_2)=0\vec b_1-1\vec b_2\): \([T]_{\mathcal B}=${M([[2, 0], [0, -1]])}\), diagonal because \(\mathcal B\) is an eigenbasis.`,
        ...augS(P14, [3, 5], S`(b) Solve \(c_1\vec b_1+c_2\vec b_2=(3,5)\)`),
        S`\([\vec x]_{\mathcal B}=(2,1)\). Check: \(2(1,2)+(1,1)=(3,5)\) ✓.`,
        S`(c) \([A^6\vec x]_{\mathcal B}=${M([["2^6", 0], [0, "(-1)^6"]])}${cv([2, 1])}=${cv([128, 1])}\), so \(A^6\vec x=128(1,2)+1(1,1)=(129,257)\).`,
        S`Check: \(A\vec x=${vt(mulv(A14, [3, 5]))}\), \(A^2\vec x=${vt(mulv(A14, mulv(A14, [3, 5])))}\), and from the formula \(A^2\vec x=2\cdot4(1,2)+(1,1)=(9,17)\) ✓.`],
      ptMap(A14, [3, 5])),
  ],
};
