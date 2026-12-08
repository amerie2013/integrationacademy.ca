// LINALG1 chapter 4 hard bank — exam-level replacements (2026-12 upgrade): parameters in ℝ⁴ (quadratic span,
// spanning, dependence and basis conditions), 4–5 vectors in ℝ⁴ through the row-reducing generators (full matrix
// feedback), dependence relations, pruning and coordinates. Each set replaces three one-step ℝ²/ℝ³ items in h4_N.mjs.
// Data appear nowhere else in the course; every stated answer is checked.
import { S, mc, num, tf, inSpanQ, coefQ, spansQ, indepQ, relQ, pivotsQ, basisQ, coordQ, rebuildQ, cols, rank, F } from "./gen4.mjs";
const pic = (vs, label) => F.row([[cols(vs), { label }]]);

const must = (ok, msg) => { if (!ok) throw new Error(`x4: ${msg}`); };
const det = (m) => (m.length === 1 ? m[0][0] : m[0].reduce((s, a, j) => s + (j % 2 ? -1 : 1) * a * det(m.slice(1).map((r) => r.filter((_, c) => c !== j))), 0));
const comb = (cs, vs) => vs[0].map((_, i) => vs.reduce((s, u, k) => s + cs[k] * u[i], 0));
const same = (a, b) => a.every((x, i) => Math.abs(x - b[i]) < 1e-9);

must([1, -2].every((k) => same(comb([k, 1 - k], [[1, 1, 1, 0], [0, 1, 2, 1]]), [k, 1, k * k, 1 - k])), "4_1a");
const F2 = (k) => [[0, 1, 1, 0], [0, 0, k, 2], [k, 0, 1, 1], [-1, 1, 1, 1]];
must([-3, -2, 0, 1, 2, 3].every((k) => det(cols(F2(k))) === k * k + k - 2), "4_2a");
const G2 = [[1, 2, 0, 1], [2, 1, 1, 0], [1, -1, 1, -1], [0, 3, -1, 2], [1, 0, 0, 0]];
must(rank(cols(G2)) === 3, "4_2b");
const H2 = [[1, 1, 0, 1], [0, 1, 1, 1], [1, 0, 1, 1], [1, 1, 1, 0]];
must(rank(cols(H2)) === 4, "4_2c");
const F3 = (k) => [[2, 1, 1, k], [1, 0, 0, -1], [1, 1, 1, -1], [0, 1, k, -1]];
must([-3, -2, 0, 1, 2].every((k) => det(cols(F3(k))) === -(k * k) - k + 2), "4_3a");
const R3 = [[1, 0, 1, 2], [0, 1, 1, 1], [2, 1, 0, 1], [3, 2, 2, 4]];
must(rank(cols(R3)) === 3 && same(comb([1, 1, 1], R3.slice(0, 3)), R3[3]), "4_3b");
const I3 = [[1, 2, 1, 0], [0, 1, 2, 1], [1, 0, 0, 1], [2, 1, 0, -1]];
must(rank(cols(I3)) === 4, "4_3c");
const V4 = (k) => [[1, 1, 1, 1], [1, -1, 1, -1], [1, k, k * k, k ** 3]];
must([1, -1].every((k) => rank(cols(V4(k))) === 2) && [0, 2, -2, 3].every((k) => rank(cols(V4(k))) === 3), "4_4a");
const P4 = [[1, 0, 2, 1], [2, 1, 3, 1], [0, 1, -1, -1], [1, 1, 1, 0], [1, 0, 0, 1]];
must(rank(cols(P4)) === 3, "4_4b");
const E4 = [[1, 0, 1, 0], [0, 1, 0, 1], [1, 0, 0, 0], [0, 1, 0, 0], [0, 0, 1, 0], [0, 0, 0, 1]];
// greedy pivot columns of [v1 v2 e1 e2 e3 e4]
const pivs = (vs) => { const out = []; let cur = []; vs.forEach((v, j) => { if (rank(cols([...cur, v])) > cur.length) { cur = [...cur, v]; out.push(j); } }); return out; };
must(JSON.stringify(pivs(E4)) === "[0,1,2,3]", "4_4c");
const P5 = [[1, 1, 0, 2], [2, 2, 0, 4], [0, 1, 1, 1], [1, 2, 1, 3], [1, 0, 1, 0]];
must(rank(cols(P5)) === 3, "4_5a");
const R5 = [[1, 0, 2, 1], [1, 1, 0, 0], [0, 2, 1, 1], [2, 5, 4, 3]];
must(rank(cols(R5)) === 3 && same(comb([1, 1, 2], R5.slice(0, 3)), R5[3]), "4_5b");
must(same(comb([1, 1], [[1, 0, 1, 1], [0, 1, 1, 2]]), [1, 1, 2, 3]), "4_5c");
const F6 = (k) => [[0, 2, 1, 1], [k, 1, -1, 1], [1, k, 1, -1], [0, 1, 2, 1]];
must([-4, -3, -1, 0, 1].every((k) => det(cols(F6(k))) === -(k * k) - 4 * k - 3), "4_6a");
const B6a = [[1, 0, 2, 1], [2, 1, 0, 1], [0, 1, 1, 1], [1, 1, 1, 0]], B6b = [[1, 2, 0, 1], [0, 1, 1, 0], [1, 3, 1, 1], [2, 0, 1, 1]];
must(rank(cols(B6a)) === 4 && rank(cols(B6b)) === 3, "4_6bc");
const B7 = [[1, 1, 0, 1], [0, 1, 1, 1], [1, 0, 1, 0], [0, 0, 1, 1]];
must(rank(cols(B7)) === 4, "4_7a");
const x7 = comb([1, -2, 3, 1], B7);
must(same(comb([3, -1], [[1, 2], [1, 3]]), comb([2, 1], [[1, 1], [0, 1]])), "4_7c");

export const X4 = {
  "4_1": [
    num(S`Find every $k$ with $(k,\ 1,\ k^2,\ 1-k)\in\operatorname{Span}\{(1,1,1,0),(0,1,2,1)\}$. Enter the sum of all such $k$.`, -1,
      S`$a(1,1,1,0)+b(0,1,2,1)=(a,\ a+b,\ a+2b,\ b)$. Entries 1, 2: $a=k$, $b=1-k$; entry 4: $b=1-k$ ✓. Entry 3: $k+2(1-k)=k^2$, so $k^2+k-2=(k-1)(k+2)=0$: $k=1$ or $k=-2$. Sum $-1$.`),
    inSpanQ([[1, 2, 0, 1], [0, 1, 2, 1], [1, 0, 1, 0]], [2, 3, 3, 1]),
    coefQ([[1, 0, 1, 1], [0, 1, 1, 2], [1, 1, 0, 1]], [3, 3, 2, 5], 2),
  ],
  "4_2": [
    num(S`The vectors $(0,1,1,0)$, $(0,0,k,2)$, $(k,0,1,1)$, $(-1,1,1,1)$ fail to span $\mathbb R^4$ for two values of $k$. Find their sum.`, -1,
      S`Four vectors span $\mathbb R^4$ exactly when the matrix with these columns has 4 pivots. Reducing (or expanding) gives the last pivot product $k^2+k-2=(k-1)(k+2)$. It vanishes for $k=1$ and $k=-2$: sum $-1$.`),
    spansQ(G2, pic(G2, "[g₁ … g₅]")),
    spansQ(H2),
  ],
  "4_3": [
    num(S`$\{(2,1,1,k),\ (1,0,0,-1),\ (1,1,1,-1),\ (0,1,k,-1)\}$ is dependent for two values of $k$. Find their product.`, -2,
      S`Put the vectors in the columns and reduce; the product of the pivots (the determinant) is $-k^2-k+2=-(k-1)(k+2)$. Dependent exactly when it is 0: $k=1$ or $k=-2$. Product $-2$.`),
    relQ(R3, 0, pic(R3, "[v₁ v₂ v₃ v₄]")),
    indepQ(I3),
  ],
  "4_4": [
    num(S`For which $k$ is $\{(1,1,1,1),\ (1,-1,1,-1),\ (1,k,k^2,k^3)\}$ dependent? Enter the product of all such $k$.`, -1,
      S`The first two are independent, so dependence means $(1,k,k^2,k^3)=a(1,1,1,1)+b(1,-1,1,-1)=(a+b,\ a-b,\ a+b,\ a-b)$. Then $k^2=1$ (entries 1, 3) and $k^3=k$ (entries 2, 4): $k=\pm1$ (the third vector equals the first or the second). Product $-1$.`),
    pivotsQ(P4, pic(P4, "[v₁ … v₅]")),
    mc(S`Extend $\{(1,0,1,0),(0,1,0,1)\}$ to a basis of $\mathbb R^4$ with the pivot columns of $[\,\vec v_1\ \vec v_2\ \vec e_1\ \vec e_2\ \vec e_3\ \vec e_4\,]$. Which standard vectors are added?`, "e₁ and e₂", ["e₃ and e₄", "e₁ and e₃", "e₂ and e₄"],
      S`Reduce the $4\times6$ matrix: pivots in columns 1, 2, 3, 4. Columns 3 and 4 are $\vec e_1,\vec e_2$; then $\vec e_3=\vec v_1-\vec e_1$ and $\vec e_4=\vec v_2-\vec e_2$ are redundant.`),
  ],
  "4_5": [
    pivotsQ(P5, pic(P5, "[v₁ … v₅]")),
    relQ(R5, 2, pic(R5, "[v₁ v₂ v₃ v₄]")),
    num(S`For which $h$ is $(1,h,2,3)$ redundant in $\{(1,0,1,1),(0,1,1,2),(1,h,2,3)\}$?`, 1,
      S`Redundant means a combination of the first two: $a(1,0,1,1)+b(0,1,1,2)=(a,\ b,\ a+b,\ a+2b)$. Entry 1: $a=1$; entry 3: $1+b=2$, $b=1$; entry 4: $1+2=3$ ✓; entry 2: $h=b=1$.`),
  ],
  "4_6": [
    num(S`$\{(0,2,1,1),\ (k,1,-1,1),\ (1,k,1,-1),\ (0,1,2,1)\}$ is NOT a basis of $\mathbb R^4$ for two values of $k$. Find their sum.`, -4,
      S`A basis needs 4 pivots. Reducing the matrix with these columns gives the pivot product (determinant) $-k^2-4k-3=-(k+1)(k+3)$, zero for $k=-1$ and $k=-3$. Sum $-4$.`),
    basisQ(B6a, pic(B6a, "[v₁ v₂ v₃ v₄]")),
    basisQ(B6b),
  ],
  "4_7": [
    coordQ(B7, x7, 2, pic([...B7, x7], "[b₁ b₂ b₃ b₄ | x]")),
    rebuildQ(B7, [2, 0, -1, 3], 3),
    num(S`$\mathcal B=\{(1,2),(1,3)\}$, $\mathcal C=\{(1,1),(0,1)\}$. If $[\vec x]_{\mathcal B}=(3,-1)$, find the second coordinate of $[\vec x]_{\mathcal C}$.`, 1,
      S`$\vec x=3(1,2)-(1,3)=(2,3)$. Then $c_1(1,1)+c_2(0,1)=(2,3)$: $c_1=2$, $c_2=1$. Check: $2(1,1)+(0,1)=(2,3)$ ✓.`),
  ],
};
