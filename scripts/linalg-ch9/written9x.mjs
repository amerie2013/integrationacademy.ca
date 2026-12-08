// LINALG1 chapter 9 — exam-length long-answer questions (2026-12 upgrade): one per main topic, 9–13 marks, linked
// parts. Appended to WRITTEN in written.mjs (inserted by prompt, so the older questions stay). Gram–Schmidt,
// projections, normal equations and line fits come from xk9.mjs (computed from the data shown); the data here
// appear nowhere else in the course.
import { F } from "./bank/gen9.mjs";
import { stepsLine } from "./bank/la.mjs";
import { M, C, gsSteps, projSteps, normalSteps, lineSteps, matlabLine } from "./xk9.mjs";

const S = String.raw;
const T = {
  1: "9.1 Orthogonal Complements", 3: "9.3 Orthogonal Projection onto a Subspace", 4: "9.4 Projection Matrices and the Normal Equations",
  5: "9.5 The Gram–Schmidt Process", 7: "9.7 Least-Squares Problems",
};
const dl = (s) => s.split("\\[").join("\\(").split("\\]").join("\\)");
const J = (arr) => dl(arr.join(" "));
const W = (t, points, prompt, feedback, fig) => ({ topic: T[t], difficulty: "hard", points, prompt: prompt.replace(/\\\(|\\\)/g, "$"), feedback: feedback.replace(/\\\(|\\\)/g, "$"), kind: "long_answer", answer: null, choices: null, fig });
const r4 = (x) => +x.toFixed(4);
const dot = (a, b) => a.reduce((s, x, i) => s + x * b[i], 0);
const tr = (A) => A[0].map((_, j) => A.map((r) => r[j]));
const code = (lines) => lines.map((l) => S`\(\texttt{${l.trim().replace(/\\/g, "BSL").replace(/%/g, "\\%").replace(/\s+/g, "\\ ").replace(/BSL/g, "\\textbackslash{}")}}\)`).join("; ");

// 9.1 four subspaces
const A1 = [[1, -1, 2, 0], [2, -2, 5, 1], [-1, 1, -1, 1]];
// 9.3 projection
const U3 = [[1, 2, 0, 1], [2, 0, 1, -2]], y3 = [3, 3, 3, 0], p3 = projSteps(U3, y3);
// 9.4 normal equations
const A4 = [[1, 0, 1], [1, 1, 0], [0, 1, 1], [1, 1, 1], [2, 0, 1]], b4 = [3, 2, 4, 3, 5], n4 = normalSteps(A4, b4);
const e4 = b4.map((t, i) => t - dot(A4[i], n4.x));
// 9.5 Gram–Schmidt
const g5 = gsSteps([[3, 2, 2, -1], [2, 1, 0, -1], [2, -1, 2, 2]]);
// 9.7 line fit
const D7 = [[1, 7.8], [2, 7.1], [4, 5.0], [5, 4.6], [8, 1.5]], L7 = lineSteps(D7);
const e7 = D7.map(([x, y]) => r4(y - L7.b0 - L7.b1 * x));

if (Math.abs(dot(tr(A4).map((c) => dot(c, e4)), [1, 1, 1])) > 1e-9 || tr(A4).some((c) => Math.abs(dot(c, e4)) > 1e-9)) throw new Error("9.4 residual not perpendicular");

export const WX = [
  W(1, 9, S`Let \(A=${M(A1)}\). (a) Row reduce \(A\) and state its rank. [2] (b) Find a basis of \(\operatorname{Row}A\) and of \(\operatorname{Nul}A\), and check with one matrix product that they are orthogonal. [3] (c) Find a basis of \(\operatorname{Col}A\) and of \(\operatorname{Nul}A^T\). [2] (d) A different linear map \(g:\mathbb R^{12}\to\mathbb R^7\) has \(\dim\operatorname{Nul}=6\). Give the size of its matrix \(B\), \(\operatorname{rank}B\) and \(\dim\operatorname{Nul}B^T\), and say whether \(g\) is onto. [2]`,
    S`(a) ${stepsLine(A1, { aug: false })} Two pivots (columns 1 and 3): rank 2. (b) Row \(A\): \((1,-1,0,-2)\), \((0,0,1,1)\). Free \(x_2=s\), \(x_4=t\): \(x_1=s+2t\), \(x_3=-t\), so Nul \(A\): \((1,1,0,0)\), \((2,0,-1,1)\). Check: \(${M([[1, -1, 0, -2], [0, 0, 1, 1]])}${M([[1, 2], [1, 0], [0, -1], [0, 1]])}=${M([[0, 0], [0, 0]])}\). (c) Pivot columns of \(A\): Col \(A\) has basis \((1,2,-1)\), \((2,5,-1)\). Nul \(A^T\) is the line perpendicular to both: \((1,2,-1)\times(2,5,-1)=(3,-1,1)\); check \(3-2-1=0\), \(6-5-1=0\). Counts \(2+2=4\), \(2+1=3\) ✓. (d) \(B\) is \(7\times12\), rank \(12-6=6\), \(\dim\operatorname{Nul}B^T=7-6=1\); not onto since rank \(6<7\).`,
    F.mat(A1, { label: "A" })),
  W(3, 10, S`Let \(W=\operatorname{span}\{\vec u_1,\vec u_2\}\) with \(\vec u_1=(1,2,0,1)\), \(\vec u_2=(2,0,1,-2)\), and \(\vec y=(3,3,3,0)\). (a) Show that \(\{\vec u_1,\vec u_2\}\) is an orthogonal basis of \(W\). [1] (b) Find \(\hat y=\operatorname{proj}_W\vec y\). [3] (c) Write \(\vec y=\hat y+\vec z\) with \(\vec z\in W^\perp\), and find the distance from \(\vec y\) to \(W\). [2] (d) Find a basis of \(W^\perp\) and express \(\vec z\) in it. [4]`,
    S`(a) \(\vec u_1\cdot\vec u_2=2+0+0-2=0\), and neither is \(\vec 0\). (b) ${J(p3.steps.slice(0, 2))} (c) ${J(p3.steps.slice(2))} (d) \(W^\perp=\operatorname{Nul}${M(U3)}\): ${stepsLine(U3, { aug: false })} Free \(x_3=s\), \(x_4=t\): \(x_1=-\tfrac12s+t\), \(x_2=\tfrac14s-t\); basis \((-2,1,4,0)\) (\(s=4\)) and \((1,-1,0,1)\). Check against \(\vec u_1,\vec u_2\): \(-2+2=0\), \(-4+4=0\), \(1-2+1=0\), \(2-2=0\). \(\vec z=0.5(-2,1,4,0)+0.5(1,-1,0,1)=(-0.5,0,2,0.5)\) ✓.`,
    F.mat([[1, 2], [2, 0], [0, 1], [1, -2]], { label: "U" })),
  W(4, 10, S`Let \(A=${M(A4)}\) and \(\vec b=${C(...b4)}\). (a) Compute \(A^TA\) and \(A^T\vec b\). [3] (b) Solve the normal equations for the least-squares solution \(\hat x\). [4] (c) Find \(\vec e=\vec b-A\hat x\), check \(A^T\vec e=\vec 0\), and give the least-squares error. [3]`,
    S`(a) \(A^TA=${M(n4.AtA)}\), \(A^T\vec b=${C(...n4.Atb)}\). (b) ${J(n4.steps.slice(1))} \(\hat x=(${n4.x.map(r4).join(",\\ ")})\). (c) \(A\hat x=(${A4.map((r) => r4(dot(r, n4.x))).join(",\\ ")})\), \(\vec e=(${e4.map(r4).join(",\\ ")})\). \(A^T\vec e=(${tr(A4).map((c) => r4(dot(c, e4))).join(",")})\) ✓. Error \(\|\vec e\|=\sqrt{${r4(dot(e4, e4))}}\approx${r4(Math.sqrt(dot(e4, e4)))}\).`,
    F.mat(A4, { label: "A (5 × 3)" })),
  W(5, 8, S`Let \(\vec v_1=(3,2,2,-1)\), \(\vec v_2=(2,1,0,-1)\), \(\vec v_3=(2,-1,2,2)\). (a) Apply Gram–Schmidt to find an orthogonal basis of \(W=\operatorname{span}\{\vec v_1,\vec v_2,\vec v_3\}\). [5] (b) Check that your vectors are mutually orthogonal and normalise them. [2] (c) State \(\dim W\). [1]`,
    S`(a) ${J(g5.steps.slice(0, -1))} (b) ${dl(g5.steps.at(-1))} (c) Three nonzero orthogonal vectors: \(\dim W=3\).`,
    F.mat([[3, 2, 2], [2, 1, -1], [2, 0, 2], [-1, -1, 2]], { label: "v₁ v₂ v₃" })),
  W(7, 13, S`A drug's concentration \(y\) (mg/L) in a patient's blood is measured \(x\) hours after a dose: \((1,\ 7.8)\), \((2,\ 7.1)\), \((4,\ 5.0)\), \((5,\ 4.6)\), \((8,\ 1.5)\). (a) Write the design matrix \(X\) and the vector \(\vec y\) for the model \(y=\beta_0+\beta_1x\). [2] (b) Form and solve the normal equations. [5] (c) Interpret \(\beta_1\) and check that the residuals add to zero. [2] (d) When does the model predict the drug is gone (\(y=0\))? [2] (e) Write MATLAB (or Octave) code that computes \(\beta_0\) and \(\beta_1\). [2]`,
    S`(a)–(b) ${J(L7.steps)} (c) \(\beta_1\approx${r4(L7.b1)}\): the level falls about \(${r4(-L7.b1)}\) mg/L per hour. Residuals \((${e7.join(",\\ ")})\), sum \(0\) ✓ (first row of \(X^T\vec e=\vec 0\)). (d) \(0=${r4(L7.b0)}${r4(L7.b1)}x\Rightarrow x=${r4(L7.b0)}/${r4(-L7.b1)}\approx${r4(-L7.b0 / L7.b1)}\) hours — an extrapolation beyond the last reading. (e) ${code(matlabLine(D7))}.`,
    F.lsq(D7, L7.b0, L7.b1)),
];
