// LINALG1 chapter 7 hard bank — exam-level replacements (2026-12 upgrade): ranges with a quadratic condition, 3×4
// preimages, maps rebuilt from three non-standard images, consistency of given images, reflections in planes of ℝ³,
// composite and inverse maps through ℝ³, "T: ℝⁿ → ℝᵐ" dimension counts, 4×5 kernels, eigenbases giving a diagonal
// [T]_B. Each set replaces three one-step items in h7_N.mjs. Data appear nowhere else in the course; every answer is
// computed from the data shown and checked.
import { S, F, M, vt, mc, num, tf, inputQ, wuQ, invMapQ, kerDimQ, ontoQ, bMatQ, coordQ, mmul } from "./gen7.mjs";

const must = (ok, msg) => { if (!ok) throw new Error(`x7: ${msg}`); };
const ax = (A, x) => A.map((r) => r.reduce((s, a, j) => s + a * x[j], 0));
const same = (a, b) => a.length === b.length && a.every((x, i) => Math.abs(x - b[i]) < 1e-9);
const comb = (cs, vs) => vs[0].map((_, i) => vs.reduce((s, u, k) => s + cs[k] * u[i], 0));

// 7_1
const R1 = [[1, 1, 2], [0, 1, 1], [2, 3, 5]];
must(same(R1[2], comb([2, 1], [R1[0], R1[1]])) && [3, -1].every((h) => h * h === 2 * h + 3), "7_1a");
const I1 = [[2, 1, 1], [1, 3, 2], [1, 0, 2]];
must(same(ax(I1, [1, -1, 2]), [3, 2, 5]), "7_1b");
const P1 = [[1, 0, 2, -1], [0, 1, 1, 1], [1, 1, 3, 0]];
must(same(ax(P1, [1, 1, 1, 0]), [3, 2, 5]), "7_1c");
// 7_2
must(same(comb([2, 1, 1], [[1, 2, 0], [0, 1, 1], [1, 0, 1]]), [3, 5, 2]) && same(comb([2, 1, 1], [[1, 1], [2, 0], [0, 3]]), [4, 5]), "7_2a");
const U2 = [[1, 2], [1, 1]], W2 = [[3, 4], [1, 3], [0, -1]];
must(same(ax(W2, [1, 0]), ax([[1, 2], [2, -1], [-1, 1]], [1, 1])) && same(ax(W2, [0, 1]), ax([[1, 2], [2, -1], [-1, 1]], [2, 1])), "7_2b");
must(same(comb([3, -1], [[1, 1, 1], [1, 2, 3]]), [2, 1, 0]) && 3 * 6 - 14 === 4, "7_2c");
// 7_3
const U3 = [[1, 0, 1], [0, 1, 1], [1, 2, 2]], W3 = [[2, 1, 3], [1, -1, 1], [0, 3, 2]], A3 = [[2, 1, 0], [2, 1, -1], [-1, 1, 1]];
must(same(mmul(A3, U3).flat(), W3.flat()), "7_3a");
const n3 = [1, 2, 2];
must(Math.abs(0 - (n3[1] * n3[2]) / 9 - -4 / 9) < 1e-12, "7_3b");
must(same([3, 1, 1].map((x, i) => x - 4 * [1, 0, 1][i]), [-1, 1, -3]), "7_3c");
// 7_4
const Rf = [[5 / 13, 12 / 13], [12 / 13, -5 / 13]];
must(same(ax(Rf, [13, 0]), [5, 12]) && same(ax(Rf, [3, 2]), [3, 2]), "7_4a");
must(9 * 1 * (2 * 3 - 1 * 0) === 54, "7_4b");
const P4 = [[1 / 5, 2 / 5], [2 / 5, 4 / 5]], R4 = P4.map((r, i) => r.map((x, j) => 2 * x - (i === j ? 1 : 0)));
must(same(mmul(R4, P4).flat(), P4.flat()) && Math.abs(2 * P4[0][1] - 0.8) < 1e-12, "7_4c");
// 7_5
const B5 = [[1, 0, 1], [2, 1, 0]], C5 = [[1, 2], [0, 1], [1, -1]];
must(same(mmul(B5, C5).flat(), [2, 1, 2, 5]), "7_5a");
const V5 = [[1, 0, 2], [1, 1, 0], [0, 1, 3]];
must(same(ax(V5, [1, 2, -1]), [-1, 3, -1]), "7_5b");
const ST5 = mmul([[0, 1], [1, 0]], [[0, -1], [1, 0]]);
must(same(ST5.flat(), [1, 0, 0, -1]) && same(ax(ST5, [2, -5]), [2, 5]), "7_5c");
// 7_6
const K6 = [[1, 2, 0, 1, 1], [0, 0, 1, 2, 1], [1, 2, 1, 3, 2], [2, 4, 1, 4, 3]];
const O6 = [[1, 0, 2, 1], [0, 1, 1, -1], [1, 1, 3, 0], [0, 0, 0, 1]];
// 7_7
const A7 = [[1, 2], [-1, 4]];
must(same(ax(A7, [2, 1]), [4, 2]) && same(ax(A7, [1, 1]), [3, 3]), "7_7a");
const b7 = [[1, 2], [1, 3]];
must(same(comb([3, -2], b7), [1, 0]) && same(comb([9, 2], b7), [11, 24]), "7_7b");
const C7 = [[1, 0, 1], [0, 1, 1], [2, 1, 0]];
must(same(ax(C7, [2, -1, 3]), [5, 2, 3]), "7_7c");

export const X7 = {
  "7_1": [
    num(S`Find every $h$ for which $(h,\ 3,\ h^2)$ is in the range of $T(\vec x)=${M(R1)}\vec x$. Enter the product of all such $h$.`, -3,
      S`Row 3 of $A$ is $2\cdot$row 1 + row 2, so reducing $[A\mid\vec b]$ ($R_3\to R_3-2R_1-R_2$) leaves $[\,0\ 0\ 0\mid b_3-2b_1-b_2\,]$: $\vec b$ is in the range exactly when $b_3=2b_1+b_2$. Here $h^2=2h+3$, $(h-3)(h+1)=0$: $h=3$ or $h=-1$. Check $h=3$: $(3,3,9)$, $9=6+3$ ✓. Product $-3$.`,
      F.mat([[1, 1, 2, "h"], [0, 1, 1, 3], [2, 3, 5, "h²"]], { label: "[A | b]" })),
    inputQ(I1, [3, 2, 5], 2),
    num(S`$T:\mathbb R^4\to\mathbb R^3$, $T(\vec x)=${M(P1)}\vec x$. Among the solutions of $T(\vec x)=(3,2,5)$, find the one with $x_3=1$, $x_4=0$, and enter $x_1+x_2$.`, 2,
      S`Row 3 = row 1 + row 2 and $5=3+2$, so the system is consistent with two free variables. With $x_3=1$, $x_4=0$: row 1: $x_1+2=3$, $x_1=1$; row 2: $x_2+1=2$, $x_2=1$. Check row 3: $1+1+3+0=5$ ✓. $x_1+x_2=2$.`,
      F.mat([[1, 0, 2, -1, 3], [0, 1, 1, 1, 2], [1, 1, 3, 0, 5]], { label: "[A | b]" })),
  ],
  "7_2": [
    num(S`$T:\mathbb R^3\to\mathbb R^2$ is linear with $T(1,2,0)=(1,1)$, $T(0,1,1)=(2,0)$, $T(1,0,1)=(0,3)$. Find the second entry of $T(3,5,2)$.`, 5,
      S`Solve $a(1,2,0)+b(0,1,1)+c(1,0,1)=(3,5,2)$: $a+c=3$, $2a+b=5$, $b+c=2$. Then $b=5-2a$, $c=3-a$, so $8-3a=2$: $a=2$, $b=1$, $c=1$. Check: $(2,4,0)+(0,1,1)+(1,0,1)=(3,5,2)$ ✓. $T(3,5,2)=2(1,1)+(2,0)+(0,3)=(4,5)$.`,
      F.mat([[1, 0, 1, 3], [2, 1, 0, 5], [0, 1, 1, 2]], { label: "[u₁ u₂ u₃ | x]" })),
    wuQ(U2, W2, 2, 0, F.row([[[[1, 2], [1, 1]], { label: "U" }], [[[3, 4], [1, 3], [0, -1]], { label: "W" }]])),
    num(S`$T:\mathbb R^3\to\mathbb R$ is linear with $T(1,1,1)=6$ and $T(1,2,3)=14$. If also $T(2,1,0)=k$, which value of $k$ is forced?`, 4,
      S`The three inputs are dependent: $(2,1,0)=3(1,1,1)-(1,2,3)$ (check: $(3-1,\ 3-2,\ 3-3)=(2,1,0)$ ✓). By linearity $T(2,1,0)=3(6)-14=4$. Any other $k$ contradicts linearity.`),
  ],
  "7_3": [
    wuQ(U3, W3, 1, 2, F.row([[U3, { label: "U" }], [W3, { label: "W" }]])),
    num(S`$T$ is the orthogonal projection of $\mathbb R^3$ onto the plane $x_1+2x_2+2x_3=0$. Find the $(2,3)$ entry of its standard matrix. (Decimal, 3 places.)`, -0.444,
      S`$A=I-\dfrac{\vec n\vec n^T}{\vec n\cdot\vec n}$ with $\vec n=(1,2,2)$, $\vec n\cdot\vec n=9$. Entry $(2,3)=0-\tfrac{2\cdot2}{9}=-\tfrac49\approx-0.444$. Check column 3: $T(\vec e_3)=(0,0,1)-\tfrac29(1,2,2)=\left(-\tfrac29,-\tfrac49,\tfrac59\right)$, and $\vec n\cdot T(\vec e_3)=\tfrac{-2-8+10}{9}=0$ ✓.`, undefined, 0.002),
    num(S`$T$ reflects $\mathbb R^3$ in the plane $x_1+x_3=0$. Find the third entry of $T(3,1,1)$.`, -3,
      S`$T(\vec x)=\vec x-2\dfrac{\vec x\cdot\vec n}{\vec n\cdot\vec n}\vec n$ with $\vec n=(1,0,1)$: $\vec x\cdot\vec n=4$, $\vec n\cdot\vec n=2$, so $T(3,1,1)=(3,1,1)-4(1,0,1)=(-1,1,-3)$. Check: the midpoint $(1,1,-1)$ lies in the plane ($1-1=0$) ✓.`),
  ],
  "7_4": [
    num(S`A reflection in a line $x_2=mx_1$ sends $(13,0)$ to $(5,12)$. Find $m$. (Decimal, 3 places.)`, 0.667,
      S`The mirror line bisects the angle between $\vec x$ and its image (same length 13): direction $(13,0)+(5,12)=(18,12)$, so $m=\tfrac{12}{18}=\tfrac23$. Check: the reflection in the line through $(3,2)$ is $\tfrac1{13}${M([[5, 12], [12, -5]])}$ and $\tfrac1{13}${M([[5, 12], [12, -5]])}${M([[13], [0]])}=${M([[5], [12]])}$ ✓.`, F.v2([[[13, 0], "x", "blue"], [[5, 12], "T(x)", "red"], [[9, 6], "line", "green"]], { xmin: -1, xmax: 14, ymin: -1, ymax: 14 }), 0.002),
    num(S`$T$ rotates by $30^\circ$ and then applies $${M([[2, 1], [0, 3]])}$. Find the area of the image of a square of side 3.`, 54,
      S`Areas scale by $|\det|$: $\det R_{30^\circ}=1$ and $\det${M([[2, 1], [0, 3]])}=6$, so the composite has $\det=6$. Square area $9$; image area $6\cdot9=54$.`),
    num(S`$P$ projects onto the line $x_2=2x_1$ and $R$ reflects in the same line. Find the $(1,2)$ entry of $RP+P$. (Decimal.)`, 0.8,
      S`$P=\tfrac15${M([[1, 2], [2, 4]])}$, $R=2P-I$. Then $RP=2P^2-P=2P-P=P$ (since $P^2=P$), so $RP+P=2P=\tfrac25${M([[1, 2], [2, 4]])}$; entry $(1,2)=\tfrac45=0.8$.`),
  ],
  "7_5": [
    num(S`$S:\mathbb R^3\to\mathbb R^2$ has matrix $${M(B5)}$ and $T:\mathbb R^2\to\mathbb R^3$ has matrix $${M(C5)}$. Find $\det$ of the matrix of $S\circ T$.`, 8,
      S`$[S\circ T]=BC=${M(B5)}${M(C5)}=${M([["1+0+1", "2+0-1"], ["2+0+0", "4+1+0"]])}=${M([[2, 1], [2, 5]])}$; $\det=10-2=8$.`,
      F.row([[B5, { label: "B" }], [C5, { label: "C" }]])),
    invMapQ(V5, [-1, 3, -1], 2, F.mat(V5, { label: "A" })),
    num(S`$T$ rotates $\mathbb R^2$ by $90^\circ$ and $S$ reflects in $x_2=x_1$. Find the second entry of $(S\circ T)^{-1}(2,5)$.`, -5,
      S`$[S\circ T]=${M([[0, 1], [1, 0]])}${M([[0, -1], [1, 0]])}=${M([[1, 0], [0, -1]])}$, the reflection in the $x_1$-axis. It is its own inverse, so $(S\circ T)^{-1}(2,5)=(2,-5)$. Check: $${M([[1, 0], [0, -1]])}${M([[2], [-5]])}=${M([[2], [5]])}$ ✓.`),
  ],
  "7_6": [
    num(S`$T:\mathbb R^7\to\mathbb R^4$, $T(\vec x)=A\vec x$, with $\dim\ker T=4$. Find $\dim\operatorname{Null}(A^T)$.`, 1,
      S`$A$ is $4\times7$. Rank–nullity: $\operatorname{rank}A=7-4=3$. $A^T$ is $7\times4$ with rank 3, so $\dim\operatorname{Null}A^T=4-3=1$ (and $T$ is not onto).`),
    kerDimQ(K6, F.mat(K6, { label: "A" })),
    ontoQ(O6, F.mat(O6, { label: "A" })),
  ],
  "7_7": [
    bMatQ(A7, [[2, 1], [1, 1]], 1, 1, F.v2([[[2, 1], "b₁", "blue"], [[1, 1], "b₂", "red"], [[4, 2], "Ab₁", "green"]], { xmin: -1, xmax: 5, ymin: -1, ymax: 5 })),
    num(S`$T(\vec b_1)=3\vec b_1$ and $T(\vec b_2)=-\vec b_2$ for $\vec b_1=(1,2)$, $\vec b_2=(1,3)$. Find the first entry of $T(1,0)$.`, 11,
      S`$[T]_{\mathcal B}=\operatorname{diag}(3,-1)$. Coordinates of $(1,0)$: $c_1(1,2)+c_2(1,3)=(1,0)$ gives $c_1=3$, $c_2=-2$ (check: $(3-2,\ 6-6)=(1,0)$ ✓). Then $[T(1,0)]_{\mathcal B}=(9,2)$ and $T(1,0)=9(1,2)+2(1,3)=(11,24)$.`),
    coordQ(C7, [5, 2, 3], 2, F.mat(C7.map((r, i) => [...r, [5, 2, 3][i]]), { label: "[P | x]" })),
  ],
};
