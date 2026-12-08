// LINALG1 chapter 6 — exam-length long-answer questions (2026-12 upgrade): 9–10 marks, linked parts. Appended to
// WRITTEN in written.mjs (inserted by prompt, so the older questions stay). One matrix inverted both ways, a
// determinant chain run backwards with A recovered, a 4 × 4 determinant with a parameter, and a matrix equation.
// Values come from xk6.mjs (computed and checked); the data here appear nowhere else in the course.
import { stepsLine } from "./bank/la.mjs";
import { M, D, T, cofactors, adjInv, expand, det, mmul, inverseQ, tq, v } from "./xk6.mjs";
import { rowPic } from "./ws/fig3.mjs";

const S = String.raw;
const TT = {
  2: "6.2 Computing Inverses by Row Reduction", 5: "6.5 Determinants and Cofactor Expansion", 6: "6.6 Properties of Determinants",
  7: "6.7 Cramer's Rule, the Adjugate and Volume",
};
const W = (t, points, prompt, feedback, fig) => ({ topic: TT[t], difficulty: "hard", points, prompt, feedback, kind: "long_answer", answer: null, choices: null, fig });
const must = (ok, msg) => { if (!ok) throw new Error(`written6x: ${msg}`); };
const MQ = (m) => M(m.map((r) => r.map((x) => (typeof x === "object" ? tq(x) : x))));
const I3 = [[1, 0, 0], [0, 1, 0], [0, 0, 1]];
const AI = (A) => A.map((r, i) => [...r, ...I3[i]]);
const pic = (...ms) => rowPic(ms.flatMap(([m, label], i) => [...(i ? [" "] : []), [m, { label }]]));

// 6.7 both ways
const A7 = [[1, 1, 1], [0, 2, 1], [1, 0, 2]], J7 = adjInv(A7);
must(J7.d === 3, "7");
// 6.6 chain
const A6 = [[0, 1, -1], [1, 2, 1], [2, 4, 4]], U6 = [[1, 2, 1], [0, -2, 2], [0, 0, 2]];
must(det(A6) === -2 && det(U6) === -4, "6");
// 6.5 parameter
const M5 = (k) => [[1, 1, 0, 2], [1, k, 0, 2], [0, 3, 2, 1], [2, 2, 1, k]];
must([-1, 0, 2, 3, 5].every((k) => det(M5(k)) === (k - 1) * (2 * k - 9)), "5");
must(mmul(M5(1), [[1], [-7], [9], [3]]).every((r) => r[0] === 0), "5d");
// 6.2 matrix equation
const A2 = [[3, 1, 0], [1, 3, 1], [0, 1, 3]], N2 = [[1, 1, 0], [1, 1, 1], [0, 1, 1]], B2 = [[1, 0], [0, 1], [2, 1]];
const X2 = mmul(inverseQ(N2).map((r) => r.map(v)), B2);
must(JSON.stringify(X2) === "[[-2,0],[3,0],[-1,1]]" && JSON.stringify(mmul(N2, X2)) === JSON.stringify(B2), "2");

export const WX = [
  W(7, 10, S`Let $A=${M(A7)}$. (a) Find $A^{-1}$ by Gauss–Jordan elimination on $[A\mid I]$. [3] (b) Compute $\det A$ by cofactor expansion. [1] (c) Find all nine cofactors, $\operatorname{adj}A$, and $A^{-1}=\tfrac1{\det A}\operatorname{adj}A$; compare with (a). [4] (d) Use (c) to find $x_2$ in $A\vec x=(1,1,1)$, and confirm with Cramer's rule. [2]`,
    S`(a) ${stepsLine(AI(A7), { aug: 3, cols: 3 })} $A^{-1}=${MQ(inverseQ(A7))}$. (b) $\det A=${expand(A7)}$. (c) ${J7.lines.map((l) => `$${l}$`).join("; ")}. $\operatorname{adj}A=C^T=${M(J7.adj)}$, $A^{-1}=\tfrac13${M(J7.adj)}$, the same as (a) ✓; check $A\,\operatorname{adj}A=${M(mmul(A7, J7.adj))}=3I$. (d) $x_2=\tfrac13(\text{row 2 of adj}A)\cdot(1,1,1)=\tfrac13(${J7.adj[1].join("+").replace(/\+-/g, "-")})=${tq({ n: J7.adj[1].reduce((s, x) => s + x, 0), d: 3 })}$. Cramer: $\det A_2=${expand(A7.map((r) => [r[0], 1, r[2]]))}$, $x_2=\tfrac{${det(A7.map((r) => [r[0], 1, r[2]]))}}{3}$ ✓.`,
    pic([A7, "A"], [J7.adj, "adj A"])),
  W(6, 9, S`A $3\times3$ matrix $A$ is reduced to $U=${M(U6)}$ by, in order, $R_1\leftrightarrow R_2$, $R_3\to R_3-2R_1$, $R_2\to-2R_2$. (a) Find $\det A$ without finding $A$. [3] (b) Find $\det(3A^{-1})$, $\det(A^2A^T)$ and $\det(\operatorname{adj}A)$. [3] (c) Recover $A$ by undoing the operations. [2] (d) Confirm $\det A$ by cofactor expansion. [1]`,
    S`(a) Factors: swap $\times(-1)$, replacement $\times1$, scaling by $-2$ $\times(-2)$: total $2$. $\det U=1(-2)(2)=-4=2\det A$, so $\det A=-2$. (b) $\det(3A^{-1})=27\cdot(-\tfrac12)=-13.5$; $\det(A^2A^T)=(-2)^3=-8$; $\det(\operatorname{adj}A)=(\det A)^2=4$. (c) Undo in reverse: $R_2\to-\tfrac12R_2$: $(0,1,-1)$; $R_3\to R_3+2R_1$: $(2,4,4)$; $R_1\leftrightarrow R_2$: $A=${M(A6)}$. Forward check: swap, $R_3-2R_1=(0,0,2)$, $-2R_2=(0,-2,2)$: $U$ ✓. (d) $\det A=${expand(A6)}$ ✓.`,
    pic([A6, "A"], [U6, "→ U"])),
  W(5, 9, S`Let $M_k=${M(M5("k"))}$. (a) Use one row operation to create a row with a single nonzero entry, and explain why it does not change the determinant. [2] (b) Expand to show $\det M_k=(k-1)(2k-9)$. [4] (c) For which $k$ is $M_k$ invertible? [1] (d) For $k=1$, find a nonzero $\vec x$ with $M_1\vec x=\vec 0$. [2]`,
    S`(a) $R_2\to R_2-R_1$ gives row 2 $=(0,k-1,0,0)$; a replacement leaves the determinant unchanged. (b) Expand along the new row 2 (only entry $(2,2)$, sign $+$): $\det M_k=(k-1)\det${M([[1, 0, 2], [0, 2, 1], [2, 1, "k"]])}$, and along its row 1: $1(2k-1)-0+2(0-4)=2k-9$. So $\det M_k=(k-1)(2k-9)$; check $k=0$: $9$ ✓. (c) Invertible for $k\ne1$ and $k\ne4.5$. (d) $k=1$: rows 1 and 2 are equal, so solve with rows 1, 3, 4: ${stepsLine(M5(1), { aug: false })} One free variable $x_4=t$: $x_3=3t$, $x_2=-\tfrac73t$, $x_1=\tfrac13t$. With $t=3$: $\vec x=(1,-7,9,3)$. Check: $M_1\vec x=${M(mmul(M5(1), [[1], [-7], [9], [3]]))}$ ✓.`,
    pic([M5("k"), "Mₖ"])),
  W(2, 9, S`Let $A=${M(A2)}$ and $B=${M(B2)}$. (a) Solve $AX=2X+B$ for the matrix $X$ symbolically. [2] (b) Find $(A-2I)^{-1}$ by Gauss–Jordan elimination. [4] (c) Compute $X$ and check it. [3]`,
    S`(a) $AX-2X=B\Rightarrow(A-2I)X=B\Rightarrow X=(A-2I)^{-1}B$ (if $A-2I$ is invertible). (b) $A-2I=${M(N2)}$. ${stepsLine(AI(N2), { aug: 3, cols: 3 })} $(A-2I)^{-1}=${MQ(inverseQ(N2))}$ ($\det=-1$). (c) $X=${MQ(inverseQ(N2))}${M(B2)}=${M(X2)}$. Check: $(A-2I)X=${M(mmul(N2, X2))}=B$ ✓.`,
    pic([N2, "A − 2I"], [B2, "B"])),
];
