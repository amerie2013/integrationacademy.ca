// LINALG1 chapter 6 — exam-level Hard level for the lessons (2026-12 upgrade): 3 chained hard practice questions per
// lesson; a new second challenge for 6.6 (a determinant chain run backwards through swap / scale / replacement, then
// A recovered by undoing the operations) and a new first challenge for 6.7 (one 3 × 3 inverted both ways: Gauss–Jordan
// on [A | I] and the full cofactor matrix → adjugate). Every value is computed in xk6.mjs and checked.
import { q, num, choice } from "./lib.mjs";
import { M, D, gjInv, adjInv, expand, det, mmul, inverseQ, tq, v } from "./xk6.mjs";

const S = String.raw;
const must = (ok, msg) => { if (!ok) throw new Error(`hard6: ${msg}`); };
const MQ = (m) => M(m.map((r) => r.map((x) => (typeof x === "object" ? tq(x) : x))));

// ---------- 6.1 ----------
const A61 = [[1, 2], [1, 4]], N61 = [[1, -2], [-1, -2]];
must(det(N61) === -4 && JSON.stringify(mmul(inverseQ(N61).map((r) => r.map(v)), [[4, 0], [0, 4]])) === "[[2,-2],[-1,-1]]", "6.1a");
must(JSON.stringify(mmul([[1, -1], [-1, 2]], [[1, -2], [0, 1]])) === "[[1,-3],[-1,4]]", "6.1c");
export const H61 = { qs: [
  q("hard", S`Solve \(AX+B=2X\) for \(X\), where \(A=${M(A61)}\) and \(B=4I\). Find \(x_{11}\).`, num(2),
    "Collect the X terms: (2I − A)X = B.", [S`\(2X-AX=B\Rightarrow(2I-A)X=B\), with \(2I-A=${M(N61)}\), \(\det=-2-2=-4\ne0\).`,
      S`\((2I-A)^{-1}=-\tfrac14${M([[-2, 2], [1, 1]])}\), so \(X=(2I-A)^{-1}(4I)=-${M([[-2, 2], [1, 1]])}=${M([[2, -2], [-1, -1]])}\).`,
      S`Check: \(${M(N61)}${M([[2, -2], [-1, -1]])}=${M([[4, 0], [0, 4]])}\) ✓.`], S`\(2\)`),
  q("hard", S`\(A^{-1}=${M([[2, -1], [3, 1]])}\). Find the \((1,2)\) entry of \((2A^T)^{-1}\).`, num(1.5, 0.001),
    "(cA)⁻¹ = (1/c)A⁻¹ and (Aᵀ)⁻¹ = (A⁻¹)ᵀ.", [S`\((2A^T)^{-1}=\tfrac12(A^T)^{-1}=\tfrac12(A^{-1})^T=\tfrac12${M([[2, 3], [-1, 1]])}\).`, S`Entry \((1,2)\): \(\tfrac32=1.5\).`], S`\(1.5\)`),
  q("hard", S`\(A=${M([[1, 2], [0, 1]])}\), \(B=${M([[2, 1], [1, 1]])}\). Find the \((2,2)\) entry of \((AB)^{-1}\).`, num(4),
    "(AB)⁻¹ = B⁻¹A⁻¹ — order reversed.", [S`\(B^{-1}=${M([[1, -1], [-1, 2]])}\) (\(\det B=1\)), \(A^{-1}=${M([[1, -2], [0, 1]])}\).`,
      S`\(B^{-1}A^{-1}=${M([[1, -3], [-1, 4]])}\): entry 4. (Check: \(AB=${M(mmul([[1, 2], [0, 1]], [[2, 1], [1, 1]]))}\), \(\det=1\), inverse \(${M([[1, -3], [-1, 4]])}\) ✓.)`], S`\(4\)`),
] };

// ---------- 6.2 ----------
const C62 = [[1, 1, 2], [0, 1, 1], [2, 1, 2]];
must(det([[1, 1, 2], [1, 2, 3], [2, 3, 5]]) === 0 && det([[1, 1, 0], [1, 2, 3], [2, 3, 5]]) === 2, "6.2a");
must(v(inverseQ(C62)[1][0]) === -2, "6.2b");
export const H62 = { qs: [
  q("hard", S`For which \(k\) is \(${M([[1, 1, "k"], [1, 2, 3], [2, 3, 5]])}\) singular?`, num(2),
    "Row reduce and look at the last pivot.", [S`\(R_2-R_1=(0,1,3-k)\), \(R_3-2R_1=(0,1,5-2k)\), then \(R_3-R_2=(0,0,2-k)\).`, S`No third pivot exactly when \(k=2\).`], S`\(2\)`),
  q("hard", S`Find the \((2,1)\) entry of \(A^{-1}\) for \(A=${M(C62)}\) (use \([A\mid I]\)).`, num(-2),
    "Reduce [A | I] to [I | A⁻¹].", [...gjInv(C62).steps, S`\(A^{-1}=${MQ(inverseQ(C62))}\); check \(A A^{-1}=I\) row 2 · column 1: \(0\cdot(-1)+1\cdot(-2)+1\cdot2=0\) ✓.`], S`\(-2\)`),
  q("hard", S`\(A^{-1}=${M([[1, 0, 2], [-1, 1, 0], [0, 2, 1]])}\). Solve \(A^T\vec x=(1,2,3)\) and give \(x_2\).`, num(8),
    "(Aᵀ)⁻¹ = (A⁻¹)ᵀ.", [S`\(\vec x=(A^{-1})^T\vec b=${M([[1, -1, 0], [0, 1, 2], [2, 0, 1]])}${M([[1], [2], [3]])}=${M([[-1], [8], [5]])}\).`], S`\(8\)`),
] };

// ---------- 6.3 ----------
const P63 = mmul([[1, 0, 0], [0, 1, 0], [0, 0, 2]], mmul([[0, 0, 1], [0, 1, 0], [1, 0, 0]], [[1, 0, 0], [-3, 1, 0], [0, 0, 1]]));
must(P63[2][0] === 2 && v(inverseQ(P63)[1][2]) === 1.5, "6.3");
export const H63 = { qs: [
  q("hard", S`\(E_1\): \(R_2\to R_2-3R_1\); \(E_2\): \(R_1\leftrightarrow R_3\); \(E_3\): \(R_3\to2R_3\) (all \(3\times3\)). Find the \((3,1)\) entry of \(E_3E_2E_1\).`, num(2),
    "Apply the three operations to I in order.", [S`\(I\to${M([[1, 0, 0], [-3, 1, 0], [0, 0, 1]])}\to${M([[0, 0, 1], [-3, 1, 0], [1, 0, 0]])}\to${M(P63)}\).`], S`\(2\)`),
  q("hard", S`Same \(P=E_3E_2E_1\). Find the \((2,3)\) entry of \(P^{-1}=E_1^{-1}E_2^{-1}E_3^{-1}\). (Decimal.)`, num(1.5, 0.001),
    "Undo in reverse order: R₃ → ½R₃, then R₁ ↔ R₃, then R₂ → R₂ + 3R₁, applied to I.", [S`\(I\xrightarrow{R_3\to\frac12R_3}${MQ([[1, 0, 0], [0, 1, 0], [0, 0, { n: 1, d: 2 }]])}\xrightarrow{R_1\leftrightarrow R_3}${MQ([[0, 0, { n: 1, d: 2 }], [0, 1, 0], [1, 0, 0]])}\xrightarrow{R_2+3R_1}${MQ(inverseQ(P63))}\).`, S`Check \(P P^{-1}=I\) ✓. Entry \(\tfrac32\).`], S`\(1.5\)`),
  q("hard", S`\(A\) (\(2\times2\)) is reduced to \(I\) by \(R_1\leftrightarrow R_2\), then \(R_2\to R_2-2R_1\), then \(R_2\to\tfrac12R_2\). Find \(a_{12}\).`, num(2),
    "A = E₁⁻¹E₂⁻¹E₃⁻¹: undo the operations on I in reverse.", [S`\(I\xrightarrow{R_2\to2R_2}${M([[1, 0], [0, 2]])}\xrightarrow{R_2\to R_2+2R_1}${M([[1, 0], [2, 2]])}\xrightarrow{R_1\leftrightarrow R_2}${M([[2, 2], [1, 0]])}=A\).`, S`Forward check: swap \(\to${M([[1, 0], [2, 2]])}\to${M([[1, 0], [0, 2]])}\to I\) ✓.`], S`\(2\)`),
] };

// ---------- 6.4 ----------
export const H64 = { qs: [
  q("hard", S`For which positive \(k\) is \(${M([[1, "k", 0], ["k", 1, "k"], [0, "k", 1]])}\) singular? (3 decimals.)`, num(0.707, 0.001),
    "Expand along row 1.", [S`\(\det=1(1-k^2)-k(k-0)+0=1-2k^2\).`, S`Zero when \(k^2=\tfrac12\): \(k=\tfrac1{\sqrt2}\approx0.707\).`], S`\(0.707\)`),
  q("hard", S`\(A\ne0\) is \(3\times3\) with \(A(1,2,-1)=\vec 0\) and \(A(0,1,1)=\vec 0\). Find \(\operatorname{rank}A\).`, num(1),
    "Two independent null vectors.", [S`\((1,2,-1)\), \((0,1,1)\) are independent, so \(\dim\operatorname{Null}A\ge2\) and rank \(\le1\).`, S`\(A\ne0\) gives rank \(\ge1\): rank 1. (So \(A\) is singular: not invertible.)`], S`\(1\)`),
  q("hard", S`\(A\) is \(n\times n\). Which statement is <strong>not</strong> equivalent to "\(A\) is invertible"?`,
    choice([S`\(A\vec x=\vec b\) is consistent for some \(\vec b\)`, S`\(A^T\vec x=\vec 0\) has only the trivial solution`, S`the columns of \(A\) span \(\mathbb R^n\)`, S`\(\det A\ne0\)`], 0),
    "Every A has Ax = 0 consistent.", [S`\(A\vec x=\vec 0\) is always consistent, even for \(A=0\). "Consistent for <em>every</em> \(\vec b\)" would be equivalent.`], "the first"),
] };

// ---------- 6.5 ----------
const A65 = [[2, 0, 1, 3], [1, 0, 0, 2], [0, 3, 1, 1], [1, 0, 2, 1]];
must(det(A65) === 3 && det([[2, 1, 3], [1, 0, 2], [1, 2, 1]]) === -1, "6.5");
export const H65 = { qs: [
  q("hard", S`Compute \(\det${M(A65)}\) by expanding along the column with most zeros.`, num(3),
    "Column 2 has one nonzero entry.", [S`Column 2: only \(a_{32}=3\), sign \((-1)^{3+2}=-1\): \(\det A=-3${D([[2, 1, 3], [1, 0, 2], [1, 2, 1]])}\).`,
      S`\(${D([[2, 1, 3], [1, 0, 2], [1, 2, 1]])}=${expand([[2, 1, 3], [1, 0, 2], [1, 2, 1]])}\).`, S`\(\det A=-3(-1)=3\).`], S`\(3\)`),
  q("hard", S`\(\det${M([["k", 1, 1], [1, "k", 1], [1, 1, "k"]])}=(k-1)^2(k+2)\). For which negative \(k\) is the matrix singular? Verify by expansion.`, num(-2),
    "Expand along row 1.", [S`\(k(k^2-1)-1(k-1)+1(1-k)=k^3-3k+2=(k-1)^2(k+2)\).`, S`Zero at \(k=1\) and \(k=-2\); the negative one is \(-2\).`], S`\(-2\)`),
  q("hard", S`Find the cofactor \(C_{23}\) of \(${M([[1, 2, 3], [4, 5, 6], [7, 8, 10]])}\).`, num(6),
    "C₂₃ = (−1)²⁺³ M₂₃.", [S`Delete row 2, column 3: \(M_{23}=${D([[1, 2], [7, 8]])}=8-14=-6\).`, S`\(C_{23}=-(-6)=6\).`], S`\(6\)`),
] };

// ---------- 6.6 ----------
const U66 = [[2, 1, 5], [0, -1, 3], [0, 0, 4]], A66 = [[0, -1, 3], [2, -2, 14], [0, 8, -16]];
must(det(U66) === -8 && det(A66) === 16, "6.6 item");
const B66 = [[2, 1, 0, 1], [4, 3, 1, 2], [-2, 1, 2, 0], [2, 3, 3, 4]];
must(det(B66) === -2, "6.6 c");
export const H66 = {
  item: ["A determinant chain, run backwards",
    S`A \(3\times3\) matrix \(A\) is reduced to \(U=${M(U66)}\) by, in order, \(R_2\to R_2-3R_1\), \(R_1\leftrightarrow R_2\), \(R_3\to\tfrac12R_3\), \(R_3\to R_3+4R_2\). Find \(\det A\), \(\det A^{-1}\) and \(\det(2A^T)\); then recover \(A\) and confirm \(\det A\) directly.`,
    [S`Track the factor each operation puts on the determinant: replacement \(\times1\), swap \(\times(-1)\), scaling a row by \(\tfrac12\) \(\times\tfrac12\), replacement \(\times1\). So \(\det U=1\cdot(-1)\cdot\tfrac12\cdot1\cdot\det A=-\tfrac12\det A\).`,
      S`\(U\) is triangular: \(\det U=2\cdot(-1)\cdot4=-8\). Hence \(\det A=\dfrac{-8}{-1/2}=16\).`,
      S`\(\det A^{-1}=\tfrac1{16}\); \(\det(2A^T)=2^3\det A^T=8\cdot16=128\).`,
      S`Undo the operations in reverse order on \(U\): \(R_3\to R_3-4R_2\): \((0,4,-8)\); \(R_3\to2R_3\): \((0,8,-16)\); \(R_1\leftrightarrow R_2\); \(R_2\to R_2+3R_1\): \((2,-2,14)\). So \(A=${M(A66)}\).`,
      S`Check by expanding along column 1 (one nonzero entry, \(a_{21}=2\), sign \(-\)): \(\det A=-2${D([[-1, 3], [8, -16]])}=-2(16-24)=16\) ✓.`],
    S`\(\det A=16\), \(\det A^{-1}=\tfrac1{16}\), \(\det(2A^T)=128\)`],
  qs: [
    q("hard", S`\(B\) is obtained from \(A\) (\(3\times3\)) by \(R_1\to2R_1\), then \(R_2\leftrightarrow R_3\), then \(R_3\to R_3+5R_1\). If \(\det B=6\), find \(\det A\).`, num(-3),
      "Multiply the factors: 2, −1, 1.", [S`\(\det B=2\cdot(-1)\cdot1\cdot\det A=-2\det A\).`, S`\(-2\det A=6\Rightarrow\det A=-3\).`], S`\(-3\)`),
    q("hard", S`\(A,B\) are \(3\times3\) with \(\det A=2\), \(\det B=-3\). Find \(\det(2A^{-1}B^2A^T)\).`, num(72),
      "det(cM) = cⁿ det M for n × n.", [S`\(2^3\cdot\tfrac12\cdot(-3)^2\cdot2=8\cdot\tfrac12\cdot9\cdot2=72\).`], S`\(72\)`),
    q("hard", S`Compute \(\det${M(B66)}\) by row reduction.`, num(-2),
      "Clear column 1 with replacements (no change), then continue.", [S`\(R_2-2R_1\), \(R_3+R_1\), \(R_4-R_1\): rows \((0,1,1,0)\), \((0,2,2,1)\), \((0,2,3,3)\).`,
        S`\(R_3-2R_2=(0,0,0,1)\), \(R_4-2R_2=(0,0,1,3)\); swap \(R_3\leftrightarrow R_4\) (sign flips): diagonal \(2,1,1,1\).`, S`\(\det=-(2\cdot1\cdot1\cdot1)=-2\).`], S`\(-2\)`),
  ],
};

// ---------- 6.7 ----------
const A67 = [[1, 2, 0], [1, 1, 1], [2, 0, 1]], G67 = gjInv(A67), J67 = adjInv(A67);
const B67 = [[2, 1, 1], [0, 1, 3], [1, 0, 2]];
must(det(B67) === 6 && adjInv(B67).adj[0][2] === 2, "6.7 adj");
must(det(B67.map((r, i) => [r[0], r[1], [1, 4, 3][i]])) === 9, "6.7 cramer");
must(Math.abs(det([[1, 2, 0], [0, 1, 3], [2, 1, 1]])) === 10, "6.7 vol");
export const H67 = {
  item: ["One inverse, two ways",
    S`Let \(A=${M(A67)}\). (a) Find \(A^{-1}\) by Gauss–Jordan elimination on \([A\mid I]\). (b) Find \(\det A\), the full matrix of cofactors, \(\operatorname{adj}A\), and \(A^{-1}=\tfrac1{\det A}\operatorname{adj}A\). Compare.`,
    [...G67.steps, S`(a) \(A^{-1}=${MQ(G67.inv)}\).`,
      S`(b) Along row 1: \(\det A=${expand(A67)}\).`,
      ...J67.lines.map((l, i) => (i ? S`\(${l}\).` : S`Cofactors \(C_{ij}=(-1)^{i+j}M_{ij}\): \(${l}\).`)),
      S`\(\operatorname{adj}A=C^T=${M(J67.adj)}\), so \(A^{-1}=\tfrac13${M(J67.adj)}=${MQ(J67.inv)}\) — the same as (a) ✓.`,
      S`Check: \(A\,\operatorname{adj}A=${M(mmul(A67, J67.adj))}=(\det A)I\) ✓.`],
    S`\(A^{-1}=\tfrac13${M(J67.adj)}\) by both methods`],
  qs: [
    q("hard", S`Find the \((1,3)\) entry of \(\operatorname{adj}B\) for \(B=${M(B67)}\).`, num(2),
      "(adj B)₁₃ = C₃₁ (transpose!).", [S`\((\operatorname{adj}B)_{13}=C_{31}=+${D([[1, 1], [1, 3]])}=3-1=2\).`], S`\(2\)`),
    q("hard", S`Use Cramer's rule to find \(x_3\) in \(${M(B67)}\vec x=(1,4,3)\). (Decimal.)`, num(1.5, 0.001),
      "x₃ = det B₃ / det B.", [S`\(\det B=${expand(B67)}\).`, S`Replace column 3 by \(\vec b\): \(\det B_3=${expand(B67.map((r, i) => [r[0], r[1], [1, 4, 3][i]]))}\).`, S`\(x_3=\tfrac96=1.5\).`], S`\(1.5\)`),
    q("hard", S`Find the volume of the parallelepiped with edges \((1,2,0)\), \((0,1,3)\), \((2,1,1)\).`, num(10),
      "Volume = |det| of the matrix with these rows.", [S`\(${expand([[1, 2, 0], [0, 1, 3], [2, 1, 1]])}\).`, S`Volume \(=|{-10}|=10\).`], S`\(10\)`),
  ],
};
