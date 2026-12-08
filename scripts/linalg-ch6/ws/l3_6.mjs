// LINALG1 chapter 6 worksheets — exam-level Level 3 problems (2026-12 upgrade): matrix equations, inverses with a
// parameter, Gauss–Jordan inverses used to solve systems, elementary-matrix factorisations, 4 × 4 determinants with a
// parameter, determinant chains run backwards (A recovered), one matrix inverted both ways (Gauss–Jordan and
// adjugate), and Cramer's rule with a parameter. Each has a figure, an answer for the key and `sol`, the full worked
// solution. Values come from ../xk6.mjs (computed and checked); the data appear nowhere else in the course.
import { svgT } from "./figT.mjs";
import { rowPic } from "./fig3.mjs";
import { M, D, T, gjInv, adjInv, expand, det, mmul, inverseQ, tq, v } from "../xk6.mjs";
import { steps, autoPlan } from "../bank/la.mjs";

const S = String.raw;
const F = (svg, w = 3.2) => svgT(svg, w);
const L3 = (q, ans, sol, fig) => ({ level: 3, space: 7, q, ans, sol, fig });
const must = (ok, msg) => { if (!ok) throw new Error(`l3_6: ${msg}`); };
const MQ = (m) => M(m.map((r) => r.map((x) => (typeof x === "object" ? tq(x) : x))));
const N = (m) => m.map((r) => r.map((x) => (typeof x === "object" ? v(x) : x)));
const cv = (x) => M(x.map((t) => [t]));
const pic = (...ms) => rowPic(ms.flatMap(([m, label], i) => [...(i ? [" "] : []), [m, { label }]]));

// 6.1
const A1 = [[2, 1], [1, 1]], Ai1 = [[1, -1], [-1, 2]], B1 = [[1, 0], [0, 2]], X1 = mmul(mmul(Ai1, B1), A1);
must(JSON.stringify(X1) === "[[0,-1],[2,3]]" && JSON.stringify(mmul(mmul(A1, X1), Ai1)) === JSON.stringify(B1), "6.1a");
must(det([[5, 2], [2, 2]]) === 6, "6.1b");
// 6.2
const A2 = [[1, 0, 1], [2, 1, 3], [1, 2, 2]], G2 = gjInv(A2), I2 = N(inverseQ(A2));
const x2a = mmul(I2, [[2], [5], [3]]).map((r) => r[0]), x2b = mmul(I2, [[0], [1], [-1]]).map((r) => r[0]);
must(det(A2) === -1 && x2a.join() === "1,0,1" && x2b.join() === "-3,-2,3", "6.2a");
const K2 = [[1, 2, 1], [0, 1, 0], [1, 0, 0]], GK = gjInv(K2);
const TK = T(N(GK.inv)), y2 = mmul(TK, [[1], [1], [1]]).map((r) => r[0]);
must(det(K2) === -1 && y2.join() === "1,-1,0" && mmul(T(K2), y2.map((x) => [x])).map((r) => r[0]).join() === "1,1,1", "6.2b");
// 6.3
const A3 = [[2, 4, 0], [0, 1, 0], [3, 6, 1]];
const E31 = [[0.5, 0, 0], [0, 1, 0], [0, 0, 1]], E32 = [[1, 0, 0], [0, 1, 0], [-3, 0, 1]], E33 = [[1, -2, 0], [0, 1, 0], [0, 0, 1]];
const Inv3 = mmul(E33, mmul(E32, E31));
must(JSON.stringify(mmul(Inv3, A3)) === "[[1,0,0],[0,1,0],[0,0,1]]" && JSON.stringify(mmul(E32, E31)) === "[[0.5,0,0],[0,1,0],[-1.5,0,1]]", "6.3a");
const PB = mmul([[1, 0, 0], [0, -1, 0], [0, 0, 1]], mmul([[1, 0, 0], [0, 1, 0], [2, 0, 1]], [[0, 1, 0], [1, 0, 0], [0, 0, 1]]));
const B3 = [[1, 0, 2], [0, 1, 1], [0, 0, 3]], A3b = mmul(N(inverseQ(PB)), B3);
must(JSON.stringify(PB) === "[[0,1,0],[-1,0,0],[0,2,1]]" && JSON.stringify(A3b) === "[[0,-1,-1],[1,0,2],[-2,0,-1]]" && det(A3b) === 3, "6.3b");
// 6.5
const A5 = (k) => [[1, 2, 0, 1], [0, k, 0, 3], [2, 1, 1, 0], [0, 1, 0, 2]];
must(det(A5(1)) === -1 && det(A5(2)) === 1 && det(A5(1.5)) === 0, "6.5a");
must([0, 2].every((x) => det([[x, 2, 1], [2, x, 1], [1, 1, 1]]) === 0) && det([[3, 2, 1], [2, 3, 1], [1, 1, 1]]) === 3, "6.5b");
// 6.6
const U6 = [[3, 0, 6], [0, 2, -4], [0, 0, 5]], A6 = [[1, 0, 2], [3, 0, 11], [0, -1, 2]];
must(det(U6) === 30 && det(A6) === 5, "6.6a");
// 6.7
const A7 = [[2, 1, 0], [1, 0, 1], [0, 1, 2]], G7 = gjInv(A7), J7 = adjInv(A7);
must(J7.d === -4, "6.7a");
const K7 = (k) => [[k, 1, 0], [1, k, 1], [0, 1, k]], b7 = [1, 0, 1];
const cr = (k, j) => det(K7(k).map((r, i) => r.map((x, c) => (c === j ? b7[i] : x)))) / det(K7(k));
must(cr(2, 0) === 1 && cr(2, 1) === -1 && cr(2, 2) === 1 && det(K7(2)) === 4, "6.7b");

export const L3P = {
  "6.1": [
    L3(S`Let \(A=${M(A1)}\) and \(B=${M(B1)}\).
(a) Solve \(AXA^{-1}=B\) for \(X\) symbolically, justifying each step.
(b) Compute \(A^{-1}\) and then \(X\).
(c) Verify \(AXA^{-1}=B\) and explain why \(\det X=\det B\).`,
      S`(a) \(X=A^{-1}BA\); (b) \(A^{-1}=${M(Ai1)}\), \(X=${M(X1)}\); (c) \(\det X=\det A^{-1}\det B\det A=\det B=2\)`,
      [S`(a) Multiply on the left by \(A^{-1}\) and on the right by \(A\) (order matters: matrix products do not commute): \(A^{-1}(AXA^{-1})A=A^{-1}BA\), so \(X=A^{-1}BA\).`,
        S`(b) \(\det A=2-1=1\), \(A^{-1}=${M(Ai1)}\). \(A^{-1}B=${M(mmul(Ai1, B1))}\), \(X=${M(mmul(Ai1, B1))}${M(A1)}=${M(X1)}\).`,
        S`(c) \(AX=${M(mmul(A1, X1))}\), \(AXA^{-1}=${M(mmul(A1, X1))}${M(Ai1)}=${M(B1)}\) ✓. \(\det X=\det A^{-1}\,\det B\,\det A=\det B=2\); directly \(0\cdot3-(-1)\cdot2=2\) ✓.`],
      F(pic([A1, "A"], [X1, "X"], [Ai1, "A⁻¹"], [B1, "= B"]))),
    L3(S`Let \(A_k=${M([["k", 2], [2, "k-3"]])}\).
(a) Find all \(k\) for which \(A_k\) is invertible.
(b) Give \(A_k^{-1}\) in terms of \(k\).
(c) For \(k=5\), solve \(A_5\vec x=(1,0)\) and check.`,
      S`(a) \(k\ne4,\ -1\); (b) \(\tfrac1{(k-4)(k+1)}${M([["k-3", -2], [-2, "k"]])}\); (c) \(\vec x=(\tfrac13,-\tfrac13)\)`,
      [S`(a) \(\det A_k=k(k-3)-4=k^2-3k-4=(k-4)(k+1)\): invertible exactly when \(k\ne4\) and \(k\ne-1\).`,
        S`(b) Swap the diagonal, negate the off-diagonal, divide by the determinant: \(A_k^{-1}=\dfrac1{(k-4)(k+1)}${M([["k-3", -2], [-2, "k"]])}\).`,
        S`(c) \(k=5\): \(\det=1\cdot6=6\), \(A_5^{-1}=\tfrac16${M([[2, -2], [-2, 5]])}\), \(\vec x=\tfrac16${M([[2, -2], [-2, 5]])}${cv([1, 0])}=\tfrac16${cv([2, -2])}=${MQ([[{ n: 1, d: 3 }], [{ n: -1, d: 3 }]])}\).`,
        S`Check: \(${M([[5, 2], [2, 2]])}${MQ([[{ n: 1, d: 3 }], [{ n: -1, d: 3 }]])}=${cv([1, 0])}\) (\(\tfrac53-\tfrac23=1\), \(\tfrac23-\tfrac23=0\)) ✓.`],
      F(pic([[["k", 2], [2, "k−3"]], "Aₖ"], [[["k−3", -2], [-2, "k"]], "adj"]))),
  ],
  "6.2": [
    L3(S`Let \(A=${M(A2)}\).
(a) Find \(A^{-1}\) by row reducing \([A\mid I]\).
(b) Check your answer with the product \(AA^{-1}\).
(c) Use \(A^{-1}\) to solve \(A\vec x=(2,5,3)\) and \(A\vec x=(0,1,-1)\).`,
      S`\(A^{-1}=${MQ(inverseQ(A2))}\); \(\vec x=(1,0,1)\) and \((-3,-2,3)\)`,
      [...G2.steps.map((s, i) => (i ? s : `(a) ${s}`)), S`\(A^{-1}=${MQ(G2.inv)}\).`,
        S`(b) \(${M(A2)}${MQ(G2.inv)}=${M(mmul(A2, I2))}\) ✓.`,
        S`(c) \(\vec x=A^{-1}\vec b\): \(${MQ(G2.inv)}${cv([2, 5, 3])}=${cv(x2a)}\) and \(${MQ(G2.inv)}${cv([0, 1, -1])}=${cv(x2b)}\).`],
      F(pic([A2, "A"], [I2, "A⁻¹"]))),
    L3(S`Let \(A_k=${M([[1, 2, 1], [0, 1, "k"], [1, "k", 0]])}\).
(a) Show \(\det A_k=-(k-1)^2\). For which \(k\) is \(A_k\) invertible?
(b) Find \(A_0^{-1}\) by Gauss–Jordan elimination.
(c) Use (b) to solve \(A_0^T\vec y=(1,1,1)\).`,
      S`(a) \(k\ne1\); (b) \(A_0^{-1}=${MQ(GK.inv)}\); (c) \(\vec y=(A_0^{-1})^T(1,1,1)=(1,-1,0)\)`,
      [S`(a) Along row 1: \(1(0-k^2)-2(0-k)+1(0-1)=-k^2+2k-1=-(k-1)^2\). Zero only at \(k=1\): invertible for every \(k\ne1\).`,
        ...GK.steps.map((s, i) => (i ? s : `(b) ${s}`)), S`\(A_0^{-1}=${MQ(GK.inv)}\); check \(\det A_0=-1\) ✓ (from (a)).`,
        S`(c) \((A_0^T)^{-1}=(A_0^{-1})^T\): \(\vec y=${M(TK)}${cv([1, 1, 1])}=${cv(y2)}\). Check: \(A_0^T\vec y=${M(T(K2))}${cv(y2)}=${cv(mmul(T(K2), y2.map((x) => [x])).map((r) => r[0]))}\) ✓.`],
      F(pic([[[1, 2, 1], [0, 1, "k"], [1, "k", 0]], "Aₖ"]))),
  ],
  "6.3": [
    L3(S`Let \(A=${M(A3)}\).
(a) Reduce \(A\) to \(I\), recording each row operation as an elementary matrix \(E_1,E_2,E_3\).
(b) Write \(A^{-1}\) as a product of elementary matrices and compute it.
(c) Write \(A\) as a product of elementary matrices and check by multiplying.`,
      S`(b) \(A^{-1}=E_3E_2E_1=${MQ(inverseQ(A3))}\); (c) \(A=E_1^{-1}E_2^{-1}E_3^{-1}\)`,
      [...steps(A3, [[S`Scale the first pivot to 1.`, ["R1*1/2"]], [S`Clear column 1.`, ["R3-3R1"]], [S`Clear column 2.`, ["R1-2R2"]]], { bar: false, intro: "(a) Start" }).steps,
        S`\(E_1=${MQ([[{ n: 1, d: 2 }, 0, 0], [0, 1, 0], [0, 0, 1]])}\) (\(R_1\to\tfrac12R_1\)), \(E_2=${M(E32)}\) (\(R_3\to R_3-3R_1\)), \(E_3=${M(E33)}\) (\(R_1\to R_1-2R_2\)).`,
        S`(b) \(E_3E_2E_1A=I\), so \(A^{-1}=E_3E_2E_1\). \(E_2E_1=${MQ([[{ n: 1, d: 2 }, 0, 0], [0, 1, 0], [{ n: -3, d: 2 }, 0, 1]])}\), \(A^{-1}=E_3(E_2E_1)=${MQ(inverseQ(A3))}\).`,
        S`(c) \(A=E_1^{-1}E_2^{-1}E_3^{-1}=${M([[2, 0, 0], [0, 1, 0], [0, 0, 1]])}${M([[1, 0, 0], [0, 1, 0], [3, 0, 1]])}${M([[1, 2, 0], [0, 1, 0], [0, 0, 1]])}\). First two: \(${M([[2, 0, 0], [0, 1, 0], [3, 0, 1]])}\); times the third: \(${M(mmul([[2, 0, 0], [0, 1, 0], [3, 0, 1]], [[1, 2, 0], [0, 1, 0], [0, 0, 1]]))}=A\) ✓.`],
      F(pic([A3, "A"], [[[1, 0, 0], [0, 1, 0], [0, 0, 1]], "→ I"]))),
    L3(S`The operations \(R_1\leftrightarrow R_2\), then \(R_3\to R_3+2R_1\), then \(R_2\to-R_2\) turn a matrix \(A\) into \(B=${M(B3)}\).
(a) Write the elementary matrices and \(P=E_3E_2E_1\) (so \(PA=B\)).
(b) Find \(\det P\), \(\det B\) and hence \(\det A\).
(c) Find \(A=P^{-1}B\) and check it by redoing the operations.`,
      S`(a) \(P=${M(PB)}\); (b) \(\det P=1\), \(\det B=3\), \(\det A=3\); (c) \(A=${M(A3b)}\)`,
      [S`(a) \(E_1=${M([[0, 1, 0], [1, 0, 0], [0, 0, 1]])}\), \(E_2=${M([[1, 0, 0], [0, 1, 0], [2, 0, 1]])}\), \(E_3=${M([[1, 0, 0], [0, -1, 0], [0, 0, 1]])}\). Apply the operations to \(I\) in order: \(P=${M(PB)}\).`,
        S`(b) \(\det E_1=-1\), \(\det E_2=1\), \(\det E_3=-1\): \(\det P=1\). \(B\) is triangular: \(\det B=1\cdot1\cdot3=3\). \(\det B=\det P\det A\Rightarrow\det A=3\).`,
        S`(c) \(P^{-1}=E_1^{-1}E_2^{-1}E_3^{-1}=${MQ(inverseQ(PB))}\), \(A=P^{-1}B=${MQ(inverseQ(PB))}${M(B3)}=${M(A3b)}\).`,
        S`Check: \(R_1\leftrightarrow R_2\): \(${M([A3b[1], A3b[0], A3b[2]])}\); \(R_3+2R_1\): \((0,0,3)\); \(R_2\to-R_2\): \((0,1,1)\). Result \(B\) ✓; and \(\det A=${expand(A3b)}\) ✓.`],
      F(pic([PB, "P"], [B3, "B"]))),
  ],
  "6.5": [
    L3(S`Let \(A_k=${M(A5("k"))}\).
(a) Choose the best row or column and expand to show \(\det A_k=2k-3\).
(b) For which \(k\) is \(A_k\) singular?
(c) For \(k=2\), find the \((3,3)\) entry of \(A_2^{-1}\) using a cofactor.`,
      S`(b) \(k=1.5\); (c) \((A_2^{-1})_{33}=C_{33}/\det A_2=1\)`,
      [S`(a) Column 3 has one nonzero entry, \(a_{33}=1\), with sign \((-1)^{3+3}=+\): \(\det A_k=${D([[1, 2, 1], [0, "k", 3], [0, 1, 2]])}\).`,
        S`Expand that along column 1 (only the top entry is nonzero): \(1\cdot${D([["k", 3], [1, 2]])}=2k-3\).`,
        S`(b) \(2k-3=0\): \(k=1.5\).`,
        S`(c) \((A^{-1})_{33}=\dfrac{C_{33}}{\det A}\) (the adjugate is the transpose of the cofactors, and \(C_{33}\) sits on the diagonal). \(C_{33}=+${D([[1, 2, 1], [0, 2, 3], [0, 1, 2]])}=1(4-3)=1\), \(\det A_2=1\): entry 1. (Check with Gauss–Jordan: \((A_2^{-1})_{33}=${tq(inverseQ(A5(2))[2][2])}\) ✓.)`],
      F(pic([A5("k"), "Aₖ"]))),
    L3(S`Let \(f(x)=${D([["x", 2, 1], [2, "x", 1], [1, 1, 1]])}\).
(a) Expand along row 3 to find \(f(x)\).
(b) Check your formula at \(x=3\) by row reduction.
(c) For each \(x\) with \(f(x)=0\), find a nonzero \(\vec v\) with \(A\vec v=\vec 0\).`,
      S`(a) \(f(x)=x^2-2x\); (b) \(f(3)=3\); (c) \(x=0\): \((1,1,-2)\); \(x=2\): \((1,-1,0)\)`,
      [S`(a) \(C_{31}=+${D([[2, 1], ["x", 1]])}=2-x\), \(C_{32}=-${D([["x", 1], [2, 1]])}=2-x\), \(C_{33}=+${D([["x", 2], [2, "x"]])}=x^2-4\).`,
        S`\(f(x)=1(2-x)+1(2-x)+1(x^2-4)=x^2-2x=x(x-2)\).`,
        ...steps([[3, 2, 1], [2, 3, 1], [1, 1, 1]], [[S`Bring the 1 to the top.`, ["R1<->R3"]], [S`Clear column 1.`, ["R2-2R1", "R3-3R1"]], [S`Clear column 2.`, ["R3+1R2"]]], { bar: false, intro: "(b) \\(x=3\\)" }).steps,
        S`One swap (sign \(-\)); diagonal \(1\cdot1\cdot(-3)\): \(f(3)=-(-3)=3=9-6\) ✓.`,
        S`(c) \(x=0\): \(${M([[0, 2, 1], [2, 0, 1], [1, 1, 1]])}${cv([1, 1, -2])}=${cv([0, 0, 0])}\). \(x=2\): rows 1 and 2 are equal; \(${M([[2, 2, 1], [2, 2, 1], [1, 1, 1]])}${cv([1, -1, 0])}=${cv([0, 0, 0])}\).`],
      F(pic([[["x", 2, 1], [2, "x", 1], [1, 1, 1]], "A"]))),
  ],
  "6.6": [
    L3(S`A \(3\times3\) matrix \(A\) is turned into \(U=${M(U6)}\) by, in order, \(R_1\to3R_1\), \(R_2\leftrightarrow R_3\), \(R_3\to R_3-R_1\), \(R_2\to-2R_2\).
(a) Find \(\det A\) without finding \(A\).
(b) Find \(\det(A^{-1})\), \(\det(-A^T)\) and \(\det(A^{-1}U)\).
(c) Recover \(A\) by undoing the operations, and confirm \(\det A\) by cofactor expansion.`,
      S`(a) 5; (b) \(\tfrac15\), \(-5\), 6; (c) \(A=${M(A6)}\)`,
      [S`(a) Factors: \(\times3\), \(\times(-1)\), \(\times1\), \(\times(-2)\); total \(6\). \(\det U=3\cdot2\cdot5=30=6\det A\), so \(\det A=5\).`,
        S`(b) \(\det A^{-1}=\tfrac15\); \(\det(-A^T)=(-1)^3\det A=-5\); \(\det(A^{-1}U)=\tfrac{30}5=6\).`,
        S`(c) Undo in reverse: \(R_2\to-\tfrac12R_2\): \((0,-1,2)\); \(R_3\to R_3+R_1\): \((3,0,11)\); \(R_2\leftrightarrow R_3\); \(R_1\to\tfrac13R_1\): \((1,0,2)\). So \(A=${M(A6)}\).`,
        S`Column 2 has one nonzero entry \(a_{32}=-1\), sign \((-1)^{3+2}=-\): \(\det A=-(-1)${D([[1, 2], [3, 11]])}=11-6=5\) ✓.`],
      F(pic([A6, "A"], [U6, "→ U"]))),
    L3(S`\(A\) is \(4\times4\) with \(\det A=-2\). \(B\) is obtained from \(A\) by \(R_1\leftrightarrow R_2\) and then \(R_3\to2R_3\).
(a) Find \(\det(3A)\), \(\det(A^{-1}A^T)\) and \(\det(A^4)\).
(b) Find \(\det B\) and \(\det(AB^{-1})\).
(c) Find \(\det(\operatorname{adj}A)\) using \(A\,\operatorname{adj}A=(\det A)I\).`,
      S`(a) \(-162\), 1, 16; (b) \(\det B=4\), \(\det(AB^{-1})=-0.5\); (c) \(-8\)`,
      [S`(a) \(\det(3A)=3^4(-2)=-162\); \(\det(A^{-1}A^T)=\tfrac1{\det A}\det A=1\); \(\det(A^4)=(-2)^4=16\).`,
        S`(b) Swap \(\times(-1)\), doubling a row \(\times2\): \(\det B=-2\cdot(-2)=4\). \(\det(AB^{-1})=\tfrac{-2}{4}=-0.5\).`,
        S`(c) \(\det A\cdot\det(\operatorname{adj}A)=\det((\det A)I)=(\det A)^4\), so \(\det(\operatorname{adj}A)=(\det A)^3=-8\).`],
      F(pic([[["R₁"], ["R₂"], ["R₃"], ["R₄"]], "A"], [[["R₂"], ["R₁"], ["2R₃"], ["R₄"]], "B"]))),
  ],
  "6.7": [
    L3(S`Let \(A=${M(A7)}\).
(a) Find \(A^{-1}\) by Gauss–Jordan elimination.
(b) Find \(\det A\), all nine cofactors, \(\operatorname{adj}A\), and \(A^{-1}=\tfrac1{\det A}\operatorname{adj}A\).
(c) Check that the two answers agree and that \(A\,\operatorname{adj}A=(\det A)I\).`,
      S`\(\det A=-4\), \(\operatorname{adj}A=${M(J7.adj)}\), \(A^{-1}=-\tfrac14\operatorname{adj}A=${MQ(J7.inv)}\)`,
      [...G7.steps.map((s, i) => (i ? s : `(a) ${s}`)), S`\(A^{-1}=${MQ(G7.inv)}\).`,
        S`(b) Along row 1: \(\det A=${expand(A7)}\).`, ...J7.lines.map((l) => S`\(${l}\).`),
        S`\(\operatorname{adj}A=C^T=${M(J7.adj)}\), \(A^{-1}=-\tfrac14${M(J7.adj)}=${MQ(J7.inv)}\).`,
        S`(c) Same matrix as (a) ✓. \(A\,\operatorname{adj}A=${M(mmul(A7, J7.adj))}=-4I\) ✓.`],
      F(pic([A7, "A"], [J7.adj, "adj A"]))),
    L3(S`Consider \(${M(K7("k"))}\vec x=${cv(b7)}\).
(a) Find the determinant and the values of \(k\) for which Cramer's rule applies.
(b) Use Cramer's rule to find \(x_2\) in terms of \(k\).
(c) For \(k=2\), find \(x_1,x_2,x_3\) by Cramer's rule and check.`,
      S`(a) \(k^3-2k\); \(k\ne0,\pm\sqrt2\); (b) \(x_2=\dfrac{-2}{k^2-2}\); (c) \((1,-1,1)\)`,
      [S`(a) Along row 1: \(k(k^2-1)-1(k-0)+0=k^3-2k=k(k^2-2)\). Cramer applies when this is nonzero: \(k\ne0\), \(k\ne\pm\sqrt2\).`,
        S`(b) Replace column 2 by \(\vec b\): \(${D([["k", 1, 0], [1, 0, 1], [0, 1, "k"]])}=k(0-1)-1(k-0)+0=-2k\). \(x_2=\dfrac{-2k}{k(k^2-2)}=\dfrac{-2}{k^2-2}\).`,
        S`(c) \(k=2\): \(\det=4\). \(\det A_1=${expand(K7(2).map((r, i) => [b7[i], r[1], r[2]]))}\), \(\det A_2=-4\), \(\det A_3=${expand(K7(2).map((r, i) => [r[0], r[1], b7[i]]))}\). So \(\vec x=(1,-1,1)\).`,
        S`Check: \(${M(K7(2))}${cv([1, -1, 1])}=${cv(mmul(K7(2), [[1], [-1], [1]]).map((r) => r[0]))}\) ✓.`],
      F(pic([K7("k"), "A"], [[[1], [0], [1]], "b"]))),
  ],
};
