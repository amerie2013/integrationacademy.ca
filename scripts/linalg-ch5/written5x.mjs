// LINALG1 chapter 5 — exam-length long-answer questions (2026-12 upgrade): 9–10 marks, linked parts. Appended to
// WRITTEN in written.mjs (inserted by prompt, so the older questions stay). Bases, dimensions and coordinates come
// from xk5.mjs (computed and checked from the matrix shown); the data here appear nowhere else in the course.
import { matSvg } from "./ws/fig2.mjs";
import { am, stepsLine } from "./bank/la.mjs";
import { info, T, coords, mulv, vt } from "./xk5.mjs";

const S = String.raw;
const TT = {
  3: "5.3 Bases of a Subspace", 4: "5.4 Dimension", 6: "5.6 Null Space, Column Space and Row Space",
  7: "5.7 Bases for the Fundamental Subspaces and the Rank–Nullity Theorem",
};
const W = (t, points, prompt, feedback, fig) => ({ topic: TT[t], difficulty: "hard", points, prompt, feedback, kind: "long_answer", answer: null, choices: null, fig });
const must = (ok, msg) => { if (!ok) throw new Error(`written5x: ${msg}`); };
const M = (m) => am(m, false);
const set = (vs) => S`\{${vs.map(vt).join(",\ ")}\}`;
const pv = (I) => I.piv.map((c, i) => [i, c]);

// 5.3 — vectors of the form, three parameters, dependent
const UA = [1, 0, 1, 2], UB = [2, 1, 3, 1], UC = [0, -1, -1, 3], W3 = T([UA, UB, UC]), I3 = info(W3);
must(I3.rank === 2 && I3.nul[0].join() === "-2,1,1", "3");
must(coords([UA, UB], [4, 1, 5, 5]).join() === "2,1", "3 member");
const X3 = T([UA, UB, [1, 0, 0, 0], [0, 1, 0, 0], [0, 0, 1, 0], [0, 0, 0, 1]]), K3 = info(X3);
// 5.4 — dimension with a parameter, then U = W
const P4 = (k) => [[1, 2, -1, 1], [2, 4, "k", 3], [1, 2, 1, 2]];
const N4 = (k) => [[1, 2, -1, 1], [2, 4, k, 3], [1, 2, 1, 2]];
must(info(N4(0)).rank === 2 && info(N4(1)).rank === 3 && info(N4(-2)).rank === 3, "4");
const I4 = info(N4(0));
const C4 = [[2, -1, 0, 0], [3, 0, 1, -2]], U0 = N4(0), P4c = C4.map((r) => U0.map((u) => r.reduce((s, x, k) => s + x * u[k], 0)));
must(P4c.flat().every((x) => x === 0) && info(C4).rank === 2, "4c");
must(K3.piv.join() === "0,1,2,3", "3e");
// 5.6 — membership and the consistency condition
const A6 = [[1, 3, 0, 2], [2, 6, 1, 3], [-1, -3, 2, -4]], I6 = info(A6);
must(I6.rank === 2 && I6.piv.join() === "0,2", "6");
must(mulv(A6, [1, 1, -2, -2]).every((x) => x === 0), "6 null");
// 5.7 — four subspaces of a 4 × 5 matrix
const A7 = [[1, -1, 0, 2, 1], [0, 0, 1, 1, -1], [2, -2, 1, 5, 1], [1, -1, 2, 4, -1]], I7 = info(A7), J7 = info(T(A7));
must(I7.rank === 2 && I7.piv.join() === "0,2" && J7.nul.map(vt).join() === "(-2,-1,1,0),(-1,-2,0,1)", "7");
must(I6.nul.map(vt).join() === "(-3,1,0,0),(-2,0,1,1)", "6 nul");

export const WX = [
  W(3, 10, S`Let $W=\{(a+2b,\ \ b-c,\ \ a+3b-c,\ \ 2a+b+3c):\ a,b,c\in\mathbb R\}$. (a) Write $W$ as a span and explain why it is a subspace of $\mathbb R^4$. [2] (b) Row reduce to find a basis of $W$ and $\dim W$. [3] (c) Express the redundant spanning vector in terms of your basis. [1] (d) Decide whether $(4,1,5,5)$ and $(4,1,5,6)$ are in $W$; give coordinates where possible. [2] (e) Extend your basis to a basis of $\mathbb R^4$ using standard basis vectors. [2]`,
    S`(a) $(a+2b,\,b-c,\,a+3b-c,\,2a+b+3c)=a${vt(UA)}+b${vt(UB)}+c${vt(UC)}$: $W=\operatorname{Span}${set([UA, UB, UC])}$, a span, so a subspace. (b) Columns $\vec u_1,\vec u_2,\vec u_3$: ${stepsLine(W3, { aug: false })} Pivots in columns 1, 2: basis $\{\vec u_1,\vec u_2\}=${set([UA, UB])}$, $\dim W=2$. (c) RREF column 3 is $(2,-1,0,0)$: $\vec u_3=2\vec u_1-\vec u_2$; check $2${vt(UA)}-${vt(UB)}=${vt(UC)}$ ✓. (d) $c_1\vec u_1+c_2\vec u_2=(c_1+2c_2,\ c_2,\ c_1+3c_2,\ 2c_1+c_2)$. For $(4,1,5,5)$: $c_2=1$, $c_1=2$; entries 3, 4: $2+3=5$ ✓, $4+1=5$ ✓: in $W$ with coordinates $(2,1)$. For $(4,1,5,6)$ the same $c_1,c_2$ are forced but entry 4 gives $5\ne6$: not in $W$. (e) Append $\vec e_1,\dots,\vec e_4$: ${stepsLine(X3, { aug: false })} Pivots in columns ${K3.piv.map((c) => c + 1).join(", ")}: keep $\vec e_1,\vec e_2$. Basis of $\mathbb R^4$: $${set([UA, UB, [1, 0, 0, 0], [0, 1, 0, 0]])}$ (4 independent vectors in $\mathbb R^4$).`,
    matSvg(I3.R, pv(I3), false)),
  W(4, 9, S`For each $k$ let $U_k=\operatorname{Span}\{(1,2,-1,1),\ (2,4,k,3),\ (1,2,1,2)\}$. (a) Row reduce the matrix with these vectors as <em>rows</em>, keeping $k$ as a letter, and find $\dim U_k$ for every $k$. [4] (b) For the exceptional $k$, give a basis of $U_k$ and write the dependent vector as a combination of the others. [2] (c) For that $k$, show $U_k=\{\vec x\in\mathbb R^4:\ 2x_1-x_2=0,\ \ 3x_1+x_3-2x_4=0\}$ using dimension. [3]`,
    S`(a) Rows: $${M(P4())}$. $R_2\to R_2-2R_1$, $R_3\to R_3-R_1$: $${M([[1, 2, -1, 1], [0, 0, "k+2", 1], [0, 0, 2, 1]])}$. $R_2\leftrightarrow R_3$, then $R_3\to R_3-\tfrac{k+2}{2}R_2$: $${M([[1, 2, -1, 1], [0, 0, 2, 1], [0, 0, 0, "1-\\tfrac{k+2}{2}"]])}$. The last entry is $-\tfrac k2$: zero exactly when $k=0$. So $\dim U_k=3$ for $k\ne0$ and $\dim U_0=2$. (b) $k=0$: ${stepsLine(N4(0), { aug: false })} Basis of $U_0$ (nonzero rows): $${set(I4.rows)}$; or from the original vectors, $\{(1,2,-1,1),(1,2,1,2)\}$, with $(2,4,0,3)=1\cdot(1,2,-1,1)+1\cdot(1,2,1,2)$ ✓. (c) Call the solution set $V$. Each spanning vector of $U_0$ satisfies both equations: $${M(C4)}${M(T([[1, 2, -1, 1], [2, 4, 0, 3], [1, 2, 1, 2]]))}=${M(P4c)}$, so $U_0\subseteq V$ ($V$ is a subspace). The coefficient matrix ${stepsLine(C4, { aug: false })} has rank 2, so $\dim V=4-2=2=\dim U_0$. A subspace of $V$ with the same dimension is all of $V$: $U_0=V$.`,
    matSvg(I4.R, pv(I4), false)),
  W(6, 10, S`Let $A=${M(A6)}$. (a) Row reduce $A$ and give bases of $\operatorname{Null}A$, $\operatorname{Col}A$ and $\operatorname{Row}A$. [4] (b) Reduce $[A\mid\vec b]$ for a general $\vec b=(b_1,b_2,b_3)$, give the condition for $\vec b\in\operatorname{Col}A$, and describe $\operatorname{Col}A$ geometrically. [3] (c) Decide whether $(2,5,0)\in\operatorname{Col}A$, $(2,6,1,3)\in\operatorname{Row}A$ and $(1,1,-2,-2)\in\operatorname{Null}A$. [3]`,
    S`(a) ${stepsLine(A6, { aug: false })} Pivots in columns 1, 3 (rank 2). $\operatorname{Null}A$: free $x_2=s$, $x_4=t$: $x_1=-3s-2t$, $x_3=t$: basis $${set(I6.nul)}$. $\operatorname{Col}A$: columns 1, 3 of $A$: $${set([[1, 2, -1], [0, 1, 2]])}$. $\operatorname{Row}A$: $${set(I6.rows)}$. Check: $2+2=4=n$ ✓. (b) $R_2-2R_1$, $R_3+R_1$: $${am([[1, 3, 0, 2, "b_1"], [0, 0, 1, -1, "b_2-2b_1"], [0, 0, 2, -2, "b_3+b_1"]])}$, then $R_3-2R_2$: last row $(0,0,0,0\mid 5b_1-2b_2+b_3)$. Consistent iff $5b_1-2b_2+b_3=0$: $\operatorname{Col}A$ is the plane through $\vec 0$ with normal $(5,-2,1)$ (check: $(1,2,-1)$: $5-4-1=0$ ✓; $(0,1,2)$: $-2+2=0$ ✓). (c) $(2,5,0)$: $10-10+0=0$: yes (it is $2(1,2,-1)+(0,1,2)$). $(2,6,1,3)=2(1,3,0,2)+1(0,0,1,-1)$ ✓: yes. $A(1,1,-2,-2)=${vt(mulv(A6, [1, 1, -2, -2]))}$: yes (it is $s=1$, $t=-2$).`,
    matSvg(I6.R, pv(I6), false)),
  W(7, 10, S`A linear function $f:\mathbb R^5\to\mathbb R^4$ is given by $f(\vec x)=A\vec x$ with $A=${M(A7)}$. (a) Find $\operatorname{rank}A$ and bases of $\operatorname{Row}A$, $\operatorname{Col}A$ and $\operatorname{Null}A$; verify rank–nullity. [4] (b) Row reduce $A^T$ to find a basis of $\operatorname{Null}A^T$; verify $\dim\operatorname{Null}A^T=4-\operatorname{rank}A$ and state the row relations it records. [3] (c) Is $f$ onto $\mathbb R^4$? Find one $\vec b$ with $A\vec x=\vec b$ inconsistent and justify using $\operatorname{Null}A^T$. [3]`,
    S`(a) ${stepsLine(A7, { aug: false })} Pivots in columns ${I7.piv.map((c) => c + 1).join(", ")}: rank 2. $\operatorname{Row}A$: $${set(I7.rows)}$. $\operatorname{Col}A$: columns 1, 3 of $A$: $${set([[1, 0, 2, 1], [0, 1, 1, 2]])}$. $\operatorname{Null}A$ (free $x_2,x_4,x_5$): $${set(I7.nul)}$. $2+3=5$ ✓. (b) ${stepsLine(T(A7), { aug: false })} Free $y_3,y_4$: $\operatorname{Null}A^T=\operatorname{Span}${set(J7.nul)}$, dimension $2=4-2$ ✓. They say $R_3=2R_1+R_2$ and $R_4=R_1+2R_2$. (c) No: $\dim\operatorname{Col}A=2\lt4$. $\vec b\in\operatorname{Col}A$ forces $\vec y\cdot\vec b=0$ for every $\vec y\in\operatorname{Null}A^T$ (since $\vec y^{\,T}A\vec x=0$). $\vec b=(0,0,1,0)$ has $${vt(J7.nul[0])}\cdot\vec b=${J7.nul[0][2]}\ne0$: inconsistent.`,
    matSvg(I7.R, pv(I7), false)),
];
