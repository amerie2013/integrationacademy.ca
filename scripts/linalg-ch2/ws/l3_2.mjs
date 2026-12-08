// LINALG1 chapter 2 worksheets — exam-level Level 3 problems (2026-12 upgrade): wide systems by Gauss–Jordan in vector
// form with the homogeneous solution read off, two-parameter consistency, rank conditions, and the structure
// x = p + x_h. Each has a figure, an answer for the key and `sol`, the full worked solution in matrix form. Row
// reductions and vector forms come from ../xk2.mjs (computed from the matrix shown). Data appear nowhere else.
import { svgT } from "./figT.mjs";
import { matSvg } from "./fig2.mjs";
import { sys, am, steps, autoPlan } from "../bank/la.mjs";
import { M, C, vecForm } from "../xk2.mjs";

const S = String.raw;
const F = (svg, w = 2.6) => svgT(svg, w);
const sysT = (rows, names) => S`\left\{${sys(rows, names)}\right.`;
const lab = (pre, arr) => arr.map((s, i) => (i ? s : pre + s));
const L3 = (q, ans, sol, fig) => ({ level: 3, space: 7, q, ans, sol, fig });
const red = (rows, intro) => steps(rows, autoPlan(rows, { cols: rows[0].length - 1 }), { intro }).steps;

const A23 = [[1, -1, 2, 0, 3, 4], [2, -2, 5, 1, 4, 9], [-1, 1, 0, 2, -5, -2]], V23 = vecForm(A23);
const P23 = [[1, 2, 1, 1, 1], [2, 4, 3, 3, 3], [1, 2, 2, 2, 2]], V23b = vecForm(P23);
const A24 = [[1, 1, -1, 2, 0, 1], [2, 3, -1, 5, 1, 4], [1, 2, 1, 4, 3, 6]], V24 = vecForm(A24);
const B24 = [[1, 1, 0, 1, 0, 3], [2, 1, 0, 3, 1, 3], [1, 1, 1, 2, 0, 3], [0, 1, 2, 1, 1, 1]], V24b = vecForm(B24);
const Z25 = [[1, 2, -1, 3], [2, 5, 1, 8], [3, 7, 0, 11]], V25 = vecForm(Z25);
const U25 = [[1, 2, -1, 3], [2, 5, 1, 8], [3, 7, 1, 12]], V25u = vecForm(U25);
const B25 = [[1, 2, 0, 3, 1], [2, 4, 1, 7, 3], [3, 6, 1, 10, 4], [1, 2, 1, 4, 2]], V25b = vecForm(B25);
const A26 = [[1, -2, 0, 1, 5, 5], [2, -4, 1, 0, 5, 3], [0, 0, 1, 1, 1, 2], [1, -2, 1, 1, 4, 4]], V26 = vecForm(A26);

export const L3P = {
  "2.3": [
    L3(S`Let \([A\mid\vec b]=${am(A23)}\).
(a) Row reduce to RREF and state \(\operatorname{rank}A\).
(b) Name the pivot and free variables and write the solution in vector form.
(c) Which unknowns have the same value in every solution?`,
      S`rank 3; \(\vec x=(2,0,1,0,0)+s(1,1,0,0,0)+t(2,0,-1,1,0)\); only \(x_5=0\) is fixed`,
      [...lab("(a)–(b) ", V23.steps.slice(0, -2)), V23.steps.at(-1),
        S`Rank 3 (three pivots). (c) \(x_5\) has no parameter in its entry of every direction vector: \(x_5=0\) always. Every other unknown changes with \(s\) or \(t\).`],
      F(matSvg(A23, [], true), 2.8)),
    L3(S`Consider \(${sysT([[1, 2, 1, 1, 1], [2, 4, 3, "a", 3], [1, 2, 2, 2, "b"]])}\).
(a) Row reduce and find all \(a,b\) for which the system has no solution.
(b) Explain why it never has exactly one solution.
(c) For \(a=3\), \(b=2\), write the solution in vector form.`,
      S`(a) \(a=3,\ b\ne2\); (b) 4 unknowns, rank at most 3; (c) \((0,0,1,0)+s(-2,1,0,0)+t(0,0,-1,1)\)`,
      [S`(a) \(R_2-2R_1=(0,0,1,a-2\mid1)\), \(R_3-R_1=(0,0,1,1\mid b-1)\), then \(R_3-R_2=(0,0,0,3-a\mid b-2)\): \[${am([[1, 2, 1, 1, 1], [0, 0, 1, "a-2", 1], [0, 0, 0, "3-a", "b-2"]])}\]`,
        S`If \(a\ne3\), the last row has a pivot in column 4: consistent. If \(a=3\), it reads \((0\ 0\ 0\ 0\mid b-2)\): no solution exactly when \(b\ne2\).`,
        S`(b) The coefficient part is \(3\times4\), so at most 3 pivots: column 2 never has one (it is twice column 1). There is always a free variable, so a consistent system has infinitely many solutions.`,
        ...lab("(c) ", V23b.steps)],
      F(matSvg([[1, 2, 1, 1, 1], [2, 4, 3, "a", 3], [1, 2, 2, 2, "b"]], [], true), 2.6)),
  ],
  "2.4": [
    L3(S`Solve by Gauss–Jordan elimination: \[${sysT(A24)}\]
(a) Give the RREF and the solution in vector form \(\vec x=\vec p+s\vec u+t\vec w\).
(b) Without further elimination, give the general solution of the homogeneous system with the same coefficients, and its dimension.
(c) Check \(\vec p\), \(\vec u\), \(\vec w\) with products.`,
      S`\(\vec x=(5,-1,3,0,0)+s(-3,0,-1,1,0)+t(-3,1,-2,0,1)\); homogeneous: \(s\vec u+t\vec w\), dimension 2`,
      [...lab("(a) ", V24.steps.slice(0, -2)), S`(b) ${V24.steps.at(-2)}`, S`(c) ${V24.steps.at(-1)}`],
      F(matSvg(A24, [], true), 2.8)),
    L3(S`Solve the \(4\times5\) system \[${sysT(B24)}\]
(a) Reduce \([A\mid\vec b]\) to RREF and state the rank.
(b) Write the solution set as a line in \(\mathbb R^5\).
(c) Find the solution with \(x_1=5\).`,
      S`rank 4; \(\vec x=(1,2,0,0,-1)+t(-2,1,-1,1,0)\); \(t=-2\): \((5,0,2,-2,-1)\)`,
      [...lab("(a) ", V24b.steps.slice(0, -2)), S`(b) ${V24b.steps.at(-2)} ${V24b.steps.at(-1)}`,
        S`(c) \(x_1=1-2t=5\Rightarrow t=-2\): \(\vec x=(1,2,0,0,-1)-2(-2,1,-1,1,0)=(5,0,2,-2,-1)\).`],
      F(matSvg(B24, [], true), 2.8)),
  ],
  "2.5": [
    L3(S`Let \(${sysT([[1, 2, -1, 3], [2, 5, 1, 8], [3, 7, "a", "b"]])}\).
(a) Find all \(a,b\) giving exactly one solution, no solution, infinitely many solutions.
(b) Solve the system when \(a=1\), \(b=12\).
(c) Solve it in vector form when \(a=0\), \(b=11\).`,
      S`(a) one: \(a\ne0\); none: \(a=0,b\ne11\); infinitely many: \(a=0,b=11\); (b) \((6,-1,1)\); (c) \((-1,2,0)+t(7,-3,1)\)`,
      [S`(a) \(R_2-2R_1=(0,1,3\mid2)\), \(R_3-3R_1=(0,1,a+3\mid b-9)\), \(R_3-R_2=(0,0,a\mid b-11)\): \[${am([[1, 2, -1, 3], [0, 1, 3, 2], [0, 0, "a", "b-11"]])}\]`,
        S`\(a\ne0\): three pivots, rank 3 = number of unknowns, exactly one solution. \(a=0\): the last row is \((0\ 0\ 0\mid b-11)\): no solution if \(b\ne11\), infinitely many if \(b=11\) (rank 2 < 3).`,
        ...lab("(b) ", V25u.steps.slice(0, -1)), S`Check: ${V25u.steps.at(-1)}`,
        ...lab("(c) ", V25.steps)],
      F(matSvg([[1, 2, -1, 3], [2, 5, 1, 8], [3, 7, "a", "b"]], [], true), 2.4)),
    L3(S`Let \(A=${M(B25.map((r) => r.slice(0, 4)))}\) and \(\vec b=(1,3,4,h)\).
(a) Find \(\operatorname{rank}A\).
(b) For which \(h\) is \(A\vec x=\vec b\) consistent? Compare \(\operatorname{rank}A\) and \(\operatorname{rank}[A\mid\vec b]\).
(c) For that \(h\), how many free variables are there? Write the solution in vector form.`,
      S`(a) 2; (b) \(h=2\) (otherwise rank \([A\mid\vec b]=3\)); (c) 2: \((1,0,1,0)+s(-2,1,0,0)+t(-3,0,-1,1)\)`,
      [S`(a)–(b) \(R_2-2R_1\), \(R_3-3R_1\), \(R_4-R_1\) all give \((0,0,1,1\mid\cdot)\): \[${am([[1, 2, 0, 3, 1], [0, 0, 1, 1, 1], [0, 0, 1, 1, 1], [0, 0, 1, 1, "h-1"]])}\xrightarrow{R_3-R_2,\ R_4-R_2}${am([[1, 2, 0, 3, 1], [0, 0, 1, 1, 1], [0, 0, 0, 0, 0], [0, 0, 0, 0, "h-2"]])}\]`,
        S`\(\operatorname{rank}A=2\). If \(h\ne2\), the last row is a pivot in the constant column: \(\operatorname{rank}[A\mid\vec b]=3>2\), inconsistent. If \(h=2\), both ranks are 2: consistent.`,
        ...lab("(c) With \\(h=2\\): ", V25b.steps), S`Free variables \(=4-2=2\).`],
      F(matSvg(B25, [], true), 2.4)),
  ],
  "2.6": [
    L3(S`Let \([A\mid\vec b]=${am(A26)}\).
(a) Solve \(A\vec x=\vec b\) and write the solution as \(\vec x=\vec p+\vec x_h\).
(b) State the general solution of \(A\vec x=\vec 0\) and its dimension, without further elimination.
(c) Verify \(A\vec p=\vec b\) and that each direction vector solves \(A\vec x=\vec 0\).`,
      S`\(\vec p=(2,0,-1,3,0)\); \(\vec x_h=s(2,1,0,0,0)+t(-3,0,1,-2,1)\), dimension 2`,
      [...lab("(a) ", V26.steps.slice(0, -2)), S`(b) ${V26.steps.at(-2)}`, S`(c) ${V26.steps.at(-1)}`],
      F(matSvg(A26, [], true), 2.8)),
    L3(S`A system \(A\vec x=\vec b\) in 4 unknowns has general solution \(\vec x=(2,-1,0,1)+s(1,0,1,0)+t(-1,2,0,1)\).
(a) Without any elimination, give all solutions of \(A\vec x=\vec 0\) and their dimension.
(b) Is \((3,-3,2,0)\) a solution of \(A\vec x=\vec b\)?
(c) If \(A\) has 2 rows, what is \(\operatorname{rank}A\)? Can \(A\vec x=\vec c\) be inconsistent for some \(\vec c\)?
(d) Find the solution with \(x_3=x_4=1\).`,
      S`(a) \(s(1,0,1,0)+t(-1,2,0,1)\), dimension 2; (b) no; (c) 2, never inconsistent; (d) \((3,-1,1,1)\)`,
      [S`(a) The homogeneous solutions are the differences of solutions: \(\vec x_h=s(1,0,1,0)+t(-1,2,0,1)\), dimension 2 (the two vectors are not parallel).`,
        S`(b) We need \((3,-3,2,0)-(2,-1,0,1)=(1,-2,2,-1)=s(1,0,1,0)+t(-1,2,0,1)\). Entry 3 forces \(s=2\), entry 4 forces \(t=-1\); then entry 1 is \(2+1=3\ne1\). Not a solution.`,
        S`(c) Two free variables: \(\operatorname{rank}A=4-2=2\). With 2 rows and rank 2, every row of the REF has a pivot, so \(A\vec x=\vec c\) is consistent for every \(\vec c\).`,
        S`(d) \(x_3=s=1\), \(x_4=1+t=1\Rightarrow t=0\): \(\vec x=(2,-1,0,1)+(1,0,1,0)=(3,-1,1,1)\).`],
      F(matSvg([[2, 1, -1], [-1, 0, 2], [0, 1, 0], [1, 0, 1]], [], false), 1.6)),
  ],
};
