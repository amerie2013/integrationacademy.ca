// LINALG1 chapter 8 worksheets — exam-level Level 3 problems (2026-12 upgrade). Each has a figure, an answer for
// the key and `sol`: the full worked solution in matrix form, printed in the "Level 3 — Full Solutions" section.
// Eigen-work comes from ../xk.mjs (computed from the matrix shown). Matrices here appear nowhere else in the course.
import { svgT } from "./figT.mjs";
import { matPic } from "./fig3.mjs";
import { orbit } from "./fig8.mjs";
import { am, steps, autoPlan } from "../bank/la.mjs";
import { M, C, pv, eigSteps } from "../xk.mjs";

const S = String.raw;
const P = (svg, w = 1.8) => svgT(svg, w);
const D = (m) => S`\left|\begin{array}{${"c".repeat(m[0].length)}}${m.map((r) => r.join(" & ")).join(" \\\\ ")}\end{array}\right|`;
const aug = (rows, intro) => steps(rows, autoPlan(rows, { cols: rows[0].length - 1 }), { intro }).steps;
const lab = (pre, arr) => arr.map((s, i) => (i ? s : pre + s));
const L3 = (q, ans, sol, fig) => ({ level: 3, space: 7, q, ans, sol, fig });

const M6 = [[-2, -3, 3], [5, 4, -5], [-1, -3, 2]];
const A12 = [[4, 2, 1], [2, 3, 2], [1, 2, 4]];
const M19 = [[7, -4, -2], [7, -4, -2], [-2, 2, 1]];
const M5 = [[1, -2, 2], [-3, -4, 5], [-4, -8, 9]];
const CMP = [[0, 1, 0], [0, 0, 1], [-3, 1, 3]];
const M4 = [[8, 9, -6], [-6, -7, 6], [0, 0, 2]];
const D2 = [[3, -3, 4], [1, -2, 5], [2, -3, 5]];
const M1 = [[3, 0, -2], [1, 2, -2], [1, 3, -3]];
const M9 = [[8, 5, -5], [-1, -2, 1], [9, 5, -6]];
const M13 = [[1, 0, 0], [-5, -4, 3], [-6, -6, 5]];
const S1 = [[3, 2, 1], [2, 2, 2], [1, 2, 3]];
const S2 = [[3, 2, -4], [2, 0, -2], [-4, -2, 3]];

export const L3P = {
  "8.1": [
    L3(S`Let \(A=${M(M6)}\).
(a) Show that \((1,-1,1)\) and \((0,1,1)\) are eigenvectors and give their eigenvalues.
(b) Show that \(1\) is an eigenvalue by row reducing \(A-I\), and find a basis of \(E_1\).
(c) Write \((3,0,4)\) as a combination of the three eigenvectors and compute \(A^3(3,0,4)\).`,
      S`(a) 4 and \(-1\); (b) \(E_1=\operatorname{span}\{(1,0,1)\}\); (c) \((66,-65,65)\)`,
      [S`(a) \(${pv(M6, [1, -1, 1])}=4${C(1, -1, 1)}\) and \(${pv(M6, [0, 1, 1])}=-1${C(0, 1, 1)}\).`,
        ...lab("(b) ", eigSteps(M6, 1).steps),
        ...aug([[1, 1, 0, 3], [-1, 0, 1, 0], [1, 1, 1, 4]], S`(c) Columns \((1,-1,1)\), \((1,0,1)\), \((0,1,1)\): solve`),
        S`Weights \(1,2,1\): \((3,0,4)=(1,-1,1)+2(1,0,1)+(0,1,1)\). So \(A^3(3,0,4)=4^3${C(1, -1, 1)}+2\cdot1^3${C(1, 0, 1)}+(-1)^3${C(0, 1, 1)}=${C("64+2", "-64-1", "64+2-1")}=${C(66, -65, 65)}\).`],
      P(matPic(M6, { label: "A" }))),
    L3(S`Let \(A=${M([["a", 2, 1], [2, "b", 2], [1, 2, "a"]])}\).
(a) Find \(a\) and \(b\) so that \((1,1,1)\) is an eigenvector with eigenvalue 7.
(b) With those values, show that \((1,0,-1)\) is an eigenvector and give its eigenvalue.
(c) Use the trace to find the third eigenvalue, and find an eigenvector for it.`,
      S`(a) \(a=4\), \(b=3\); (b) \(\lambda=3\); (c) \(\lambda=1\), \((1,-2,1)\)`,
      [S`(a) \(A${C(1, 1, 1)}=${C("a+3", "b+4", "a+3")}=${C(7, 7, 7)}\): \(a=4\), \(b=3\), so \(A=${M(A12)}\).`,
        S`(b) \(${pv(A12, [1, 0, -1])}=3${C(1, 0, -1)}\): eigenvalue 3.`,
        S`(c) \(\operatorname{tr}A=4+3+4=11=7+3+\lambda_3\), so \(\lambda_3=1\).`,
        ...eigSteps(A12, 1).steps],
      P(matPic([["a", 2, 1], [2, "b", 2], [1, 2, "a"]], { label: "A" }))),
    L3(S`Let \(A=${M(M19)}\).
(a) Explain why \(A\) is singular and find a basis of \(E_0=\operatorname{Nul}A\).
(b) Show that \((1,1,1)\) is an eigenvector.
(c) Find the remaining eigenvalue from the trace, and an eigenvector for it.
(d) Compute \(A^5(2,1,3)\).`,
      S`(a) \(E_0=\operatorname{span}\{(0,1,-2)\}\); (b) \(\lambda=1\); (c) \(\lambda=3\), \((1,1,0)\); (d) \((244,244,1)\)`,
      [S`(a) Rows 1 and 2 are equal, so \(\det A=0\) and 0 is an eigenvalue.`,
        ...eigSteps(M19, 0).steps,
        S`(b) \(${pv(M19, [1, 1, 1])}=1${C(1, 1, 1)}\).`,
        S`(c) \(\operatorname{tr}A=7-4+1=4=0+1+\lambda_3\), so \(\lambda_3=3\).`,
        ...eigSteps(M19, 3).steps,
        S`(d) \((2,1,3)=-(0,1,-2)+(1,1,1)+(1,1,0)\) (check: \(${C("0+1+1", "-1+1+1", "2+1+0")}=${C(2, 1, 3)}\)). So \(A^5(2,1,3)=0+1^5${C(1, 1, 1)}+3^5${C(1, 1, 0)}=${C(244, 244, 1)}\).`],
      P(matPic(M19, { label: "A" }))),
  ],
  "8.2": [
    L3(S`Let \(A=${M(M5)}\).
(a) Find \(p(\lambda)=\det(A-\lambda I)\) by cofactor expansion along row 1, and factor it.
(b) Check the eigenvalues against \(\operatorname{tr}A\) and \(\det A\).
(c) Find an eigenvector for the largest eigenvalue.`,
      S`(a) \(p(\lambda)=-(\lambda-1)(\lambda-2)(\lambda-3)\); (c) \((1,1,2)\)`,
      [S`(a) \[p(\lambda)=(1-\lambda)${D([["-4-\\lambda", 5], [-8, "9-\\lambda"]])}+2${D([[-3, 5], [-4, "9-\\lambda"]])}+2${D([[-3, "-4-\\lambda"], [-4, -8]])}.\]`,
        S`Minors: \((-4-\lambda)(9-\lambda)+40=\lambda^2-5\lambda+4=(\lambda-1)(\lambda-4)\); \(-3(9-\lambda)+20=3\lambda-7\); \(24-4(4+\lambda)=8-4\lambda\).`,
        S`\(p(\lambda)=-(\lambda-1)^2(\lambda-4)+(6\lambda-14)+(16-8\lambda)=-(\lambda-1)^2(\lambda-4)-2(\lambda-1)=-(\lambda-1)\big[\lambda^2-5\lambda+6\big]=-(\lambda-1)(\lambda-2)(\lambda-3)\).`,
        S`(b) \(1+2+3=6=1-4+9=\operatorname{tr}A\) ✓; \(1\cdot2\cdot3=6=p(0)=\det A\) ✓.`,
        ...lab("(c) ", eigSteps(M5, 3).steps)],
      P(matPic(M5, { label: "A" }))),
    L3(S`Let \(A=${M(CMP)}\).
(a) Show that \(p(\lambda)=-(\lambda^3-3\lambda^2-\lambda+3)\) and factor it.
(b) Show that \((1,\lambda,\lambda^2)\) is an eigenvector for each eigenvalue \(\lambda\).
(c) The sequence \(a_{k+3}=3a_{k+2}+a_{k+1}-3a_k\) has \(a_0=3\), \(a_1=3\), \(a_2=11\). Use (a)–(b) with \(\vec x_k=(a_k,a_{k+1},a_{k+2})\) to find a formula for \(a_k\).`,
      S`(a) \(-(\lambda-1)(\lambda+1)(\lambda-3)\); (c) \(a_k=1+(-1)^k+3^k\)`,
      [S`(a) Row 1: \(${D([["-\\lambda", 1, 0], [0, "-\\lambda", 1], [-3, 1, "3-\\lambda"]])}=-\lambda\big[\lambda(\lambda-3)-1\big]-1\big[0+3\big]=-\lambda^3+3\lambda^2+\lambda-3\).`,
        S`\(\lambda^3-3\lambda^2-\lambda+3=\lambda^2(\lambda-3)-(\lambda-3)=(\lambda-3)(\lambda-1)(\lambda+1)\): eigenvalues \(1,-1,3\).`,
        S`(b) \(A${C(1, "\\lambda", "\\lambda^2")}=${C("\\lambda", "\\lambda^2", "-3+\\lambda+3\\lambda^2")}\), and \(p(\lambda)=0\) gives \(\lambda^3=3\lambda^2+\lambda-3\), so this is \(\lambda${C(1, "\\lambda", "\\lambda^2")}\). Eigenvectors \((1,1,1)\), \((1,-1,1)\), \((1,3,9)\).`,
        ...aug([[1, 1, 1, 3], [1, -1, 3, 3], [1, 1, 9, 11]], S`(c) \(\vec x_{k+1}=A\vec x_k\) and \(\vec x_0=(3,3,11)\). Weights`),
        S`\(c_1=c_2=c_3=1\): \(\vec x_k=1^k${C(1, 1, 1)}+(-1)^k${C(1, -1, 1)}+3^k${C(1, 3, 9)}\); the first entry is \(a_k=1+(-1)^k+3^k\). Check \(a_3=3(11)+3-3(3)=27=1-1+27\) ✓.`],
      P(matPic(CMP, { label: "companion A" }))),
    L3(S`A \(3\times3\) matrix \(A\) has \(\operatorname{tr}A=4\), \(\det A=-4\), and \(A-2I\) is singular.
(a) Find all eigenvalues of \(A\).
(b) Find the eigenvalues of \(A^{-1}\) and of \(A^2-3I\).
(c) Find \(\operatorname{tr}(A^{-1})\) and \(\det(A^2-3I)\).`,
      S`(a) \(2,\ 1\pm\sqrt3\); (b) \(\tfrac12,\ \tfrac1{1\pm\sqrt3}\); \(1,\ 1\pm2\sqrt3\); (c) \(-\tfrac12\), \(-11\)`,
      [S`(a) 2 is an eigenvalue. The other two have sum \(4-2=2\) and product \(-4/2=-2\): \(\lambda^2-2\lambda-2=0\), \(\lambda=1\pm\sqrt3\).`,
        S`(b) \(A^{-1}\): \(\tfrac12\), \(\tfrac1{1+\sqrt3}=\tfrac{\sqrt3-1}2\), \(\tfrac1{1-\sqrt3}=-\tfrac{1+\sqrt3}2\). \(A^2-3I\): \(4-3=1\) and \((1\pm\sqrt3)^2-3=1\pm2\sqrt3\).`,
        S`(c) \(\operatorname{tr}(A^{-1})=\tfrac12+\tfrac{\sqrt3-1}2-\tfrac{1+\sqrt3}2=-\tfrac12\). \(\det(A^2-3I)=1\cdot(1+2\sqrt3)(1-2\sqrt3)=1-12=-11\).`],
      undefined),
  ],
  "8.3": [
    L3(S`Let \(A=${M(M4)}\).
(a) Find \(p(\lambda)\) by expanding along row 3.
(b) Find a basis of each eigenspace and state the algebraic and geometric multiplicities.
(c) Is \(A\) diagonalisable? If so, give \(P\) and \(D\) and check one column of \(AP=PD\).`,
      S`(a) \(-(\lambda-2)^2(\lambda+1)\); (b) \(E_2\): \((3,-2,0),(1,0,1)\); \(E_{-1}\): \((1,-1,0)\); (c) yes`,
      [S`(a) \(p(\lambda)=(2-\lambda)${D([["8-\\lambda", 9], [-6, "-7-\\lambda"]])}=(2-\lambda)\big[\lambda^2-\lambda-56+54\big]=(2-\lambda)(\lambda-2)(\lambda+1)\).`,
        ...lab("(b) ", eigSteps(M4, 2).steps), ...eigSteps(M4, -1).steps,
        S`\(\lambda=2\): algebraic 2, geometric 2. \(\lambda=-1\): 1 and 1.`,
        S`(c) Yes: \(P=${M([[3, 1, 1], [-2, 0, -1], [0, 1, 0]])}\), \(D=\operatorname{diag}(2,2,-1)\). Column 3: \(${pv(M4, [1, -1, 0])}=-1${C(1, -1, 0)}\) ✓.`],
      P(matPic(M4, { label: "A" }))),
    L3(S`\(A=${M(D2)}\) has eigenvalues \(1,1,4\).
(a) Check these against \(\operatorname{tr}A\) and \(\det A\).
(b) Find \(\dim E_1\) and \(\dim E_4\), with bases.
(c) Does \(A\) have an eigenbasis? Explain with the multiplicities.`,
      S`(b) \(E_1=\operatorname{span}\{(1,2,1)\}\), \(E_4=\operatorname{span}\{(1,1,1)\}\); (c) no: defective`,
      [S`(a) \(\operatorname{tr}A=3-2+5=6=1+1+4\) ✓. \(\det A=3(-10+15)+3(5-10)+4(-3+4)=15-15+4=4=1\cdot1\cdot4\) ✓.`,
        ...lab("(b) ", eigSteps(D2, 1).steps), ...eigSteps(D2, 4).steps,
        S`(c) Only \(1+1=2\) independent eigenvectors in \(\mathbb R^3\): \(\lambda=1\) has algebraic multiplicity 2 but geometric multiplicity 1, so \(A\) is defective and has no eigenbasis.`],
      P(matPic(D2, { label: "A" }))),
    L3(S`Let \(A=${M([[1, "a", "b"], [0, 1, 0], [0, 0, 2]])}\).
(a) Give the eigenvalues and their algebraic multiplicities.
(b) For which \(a,b\) is \(\dim E_1=2\)?
(c) For those values give an eigenbasis; for the others explain why none exists.`,
      S`(a) 1 (twice), 2; (b) \(a=0\), any \(b\); (c) \(\{(1,0,0),(0,1,0),(b,0,1)\}\)`,
      [S`(a) Triangular: eigenvalues \(1,1,2\).`,
        S`(b) \(A-I=${M([[0, "a", "b"], [0, 0, 0], [0, 0, 1]])}\xrightarrow{R_1\to R_1-bR_3}${M([[0, "a", 0], [0, 0, 0], [0, 0, 1]])}\): rank 1 exactly when \(a=0\), and then \(\dim E_1=2\).`,
        S`(c) \(a=0\): \(E_1=\operatorname{span}\{(1,0,0),(0,1,0)\}\); \(A-2I=${M([[-1, 0, "b"], [0, -1, 0], [0, 0, 0]])}\) gives \(E_2=\operatorname{span}\{(b,0,1)\}\). If \(a\ne0\), \(\dim E_1=1\lt2\): defective, no eigenbasis.`],
      P(matPic([[1, "a", "b"], [0, 1, 0], [0, 0, 2]], { label: "A" }))),
  ],
  "8.4": [
    L3(S`\(A=${M(M1)}\) has eigenvalues \(-1,1,2\).
(a) Find an eigenvector for each.
(b) Write \(P\) and \(D\), find \(P^{-1}\) by row reducing \([P\mid I]\), and check \(AP=PD\).
(c) Use \(A^{-1}=PD^{-1}P^{-1}\) to find \(A^{-1}\).`,
      S`\(P=${M([[1, 1, 2], [1, 1, 1], [2, 1, 1]])}\), \(D=\operatorname{diag}(-1,1,2)\); \(A^{-1}=${M([[0, 3, -2], ["-\\tfrac12", "\\tfrac72", -2], ["-\\tfrac12", "\\tfrac92", -3]])}\)`,
      [...lab("(a) ", eigSteps(M1, -1, { check: false }).steps), ...eigSteps(M1, 1, { check: false }).steps, ...eigSteps(M1, 2, { check: false }).steps,
        ...steps([[1, 1, 2, 1, 0, 0], [1, 1, 1, 0, 1, 0], [2, 1, 1, 0, 0, 1]], autoPlan([[1, 1, 2, 1, 0, 0], [1, 1, 1, 0, 1, 0], [2, 1, 1, 0, 0, 1]], { cols: 3 }), { bar: 3, intro: S`(b) \(P=${M([[1, 1, 2], [1, 1, 1], [2, 1, 1]])}\), \(D=\operatorname{diag}(-1,1,2)\). Row reduce \([P\mid I]\)` }).steps,
        S`\(P^{-1}=${M([[0, -1, 1], [-1, 3, -1], [1, -1, 0]])}\). \(AP=${M(M1)}${M([[1, 1, 2], [1, 1, 1], [2, 1, 1]])}=${M([[-1, 1, 4], [-1, 1, 2], [-2, 1, 2]])}=PD\) ✓.`,
        S`(c) \(PD^{-1}=${M([[-1, 1, 1], [-1, 1, "\\tfrac12"], [-2, 1, "\\tfrac12"]])}\), and \[A^{-1}=PD^{-1}P^{-1}=${M([[-1, 1, 1], [-1, 1, "\\tfrac12"], [-2, 1, "\\tfrac12"]])}${M([[0, -1, 1], [-1, 3, -1], [1, -1, 0]])}=${M([[0, 3, -2], ["-\\tfrac12", "\\tfrac72", -2], ["-\\tfrac12", "\\tfrac92", -3]])}.\]`],
      P(matPic(M1, { label: "A" }))),
    L3(S`\(A=${M(M9)}\) has eigenvalues \(3,-1,-2\).
(a) Find an eigenvector for each.
(b) Diagonalise \(A\) and check \(AP=PD\).
(c) Write \((1,1,0)\) in the eigenbasis and compute \(A^2(1,1,0)\).`,
      S`(a) \((1,0,1)\), \((0,1,1)\), \((1,-1,1)\); (c) \((19,7,18)\)`,
      [...lab("(a) ", eigSteps(M9, 3, { check: false }).steps), ...eigSteps(M9, -1, { check: false }).steps, ...eigSteps(M9, -2, { check: false }).steps,
        S`(b) \(P=${M([[1, 0, 1], [0, 1, -1], [1, 1, 1]])}\), \(D=\operatorname{diag}(3,-1,-2)\): \(AP=${M([[3, 0, -2], [0, -1, 2], [3, -1, -2]])}=PD\) ✓.`,
        ...aug([[1, 0, 1, 1], [0, 1, -1, 1], [1, 1, 1, 0]], S`(c) Solve \(P\vec c=(1,1,0)\)`),
        S`\(\vec c=(3,-1,-2)\). \(A^2(1,1,0)=3\cdot9${C(1, 0, 1)}-1\cdot1${C(0, 1, 1)}-2\cdot4${C(1, -1, 1)}=${C("27-8", "-1+8", "27-1-8")}=${C(19, 7, 18)}\).`],
      P(matPic(M9, { label: "A" }))),
    L3(S`Find the matrix \(A\) with eigenvectors \((1,0,1)\), \((0,1,-1)\), \((1,1,1)\) for \(\lambda=1,-1,2\).
(a) Write \(P\) and \(D\) and find \(P^{-1}\) by row reducing \([P\mid I]\).
(b) Compute \(A=PDP^{-1}\).
(c) Check one eigenvector, and check \(\operatorname{tr}A\) and \(\det A\) against \(D\).`,
      S`\(A=${M([[0, 1, 1], [-3, 2, 3], [1, 1, 0]])}\)`,
      [...steps([[1, 0, 1, 1, 0, 0], [0, 1, 1, 0, 1, 0], [1, -1, 1, 0, 0, 1]], autoPlan([[1, 0, 1, 1, 0, 0], [0, 1, 1, 0, 1, 0], [1, -1, 1, 0, 0, 1]], { cols: 3 }), { bar: 3, intro: S`(a) \(P=${M([[1, 0, 1], [0, 1, 1], [1, -1, 1]])}\), \(D=\operatorname{diag}(1,-1,2)\). Row reduce \([P\mid I]\)` }).steps,
        S`(b) \(P^{-1}=${M([[2, -1, -1], [1, 0, -1], [-1, 1, 1]])}\), \(PD=${M([[1, 0, 2], [0, -1, 2], [1, 1, 2]])}\), \[A=PDP^{-1}=${M([[1, 0, 2], [0, -1, 2], [1, 1, 2]])}${M([[2, -1, -1], [1, 0, -1], [-1, 1, 1]])}=${M([[0, 1, 1], [-3, 2, 3], [1, 1, 0]])}.\]`,
        S`(c) \(${pv([[0, 1, 1], [-3, 2, 3], [1, 1, 0]], [1, 1, 1])}=2${C(1, 1, 1)}\) ✓. \(\operatorname{tr}A=2=1-1+2\) ✓; \(\det A=0-1(0-3)+1(-3-2)=-2=1(-1)(2)\) ✓.`],
      P(matPic([[1, 0, 1], [0, 1, 1], [1, -1, 1]], { label: "P" }))),
  ],
  "8.5": [
    L3(S`Each month 60% of the members who use a gym keep using it and 40% stop; 10% of those who stopped come back and 90% stay away. Now 3000 use it and 2000 do not.
(a) Write the transition matrix \(M\).
(b) Diagonalise \(M\).
(c) Find both numbers after 4 months.
(d) Find \(\lim M^k\) and the long-run numbers.`,
      S`(c) \((1125,\ 3875)\); (d) \(${M([["0.2", "0.2"], ["0.8", "0.8"]])}\), \((1000,\ 4000)\)`,
      [S`(a) \(M=${M([["0.6", "0.1"], ["0.4", "0.9"]])}\) (columns sum to 1), \(\vec x_0=(3000,2000)\).`,
        S`(b) \(\lambda_1=1\), \(\lambda_2=\operatorname{tr}M-1=0.5\). \(M-I\) times 10: \(${M([[-4, 1], [4, -1]])}\xrightarrow{R_2\to R_2+R_1}${M([[-4, 1], [0, 0]])}\): \((1,4)\). \(M-0.5I=${M([["0.1", "0.1"], ["0.4", "0.4"]])}\): \((1,-1)\).`,
        S`\(P=${M([[1, 1], [4, -1]])}\), \(D=\operatorname{diag}(1,\ 0.5)\), \(\det P=-5\), \(P^{-1}=\tfrac15${M([[1, 1], [4, -1]])}\).`,
        S`(c) \(${am([[1, 1, 3000], [4, -1, 2000]])}\xrightarrow{R_2\to R_2-4R_1}${am([[1, 1, 3000], [0, -5, -10000]])}\): \(c_2=2000\), \(c_1=1000\).`,
        S`\(\vec x_4=1000${C(1, 4)}+2000(0.5)^4${C(1, -1)}=${C("1000+125", "4000-125")}=${C(1125, 3875)}\).`,
        S`(d) \(\lim M^k=P${M([[1, 0], [0, 0]])}P^{-1}=${M([[1, 0], [4, 0]])}\cdot\tfrac15${M([[1, 1], [4, -1]])}=${M([["0.2", "0.2"], ["0.8", "0.8"]])}\); long run \(5000(0.2,0.8)=(1000,4000)\).`],
      orbit([[0.6, 0.1], [0.4, 0.9]], [0.6, 0.4], 6, { w: 3.2, lines: [[1, 4]] })),
    L3(S`\(A=${M(M13)}\) has eigenvalues \(-1,1,2\).
(a) Find an eigenvector for each.
(b) Write \(\vec x_0=(1,1,3)\) in the eigenbasis.
(c) Compute \(\vec x_5=A^5\vec x_0\).
(d) Describe \(\vec x_k\) for large \(k\).`,
      S`(c) \((1,30,63)\); (d) grows like \(2^k(0,1,2)\)`,
      [...lab("(a) ", eigSteps(M13, -1, { check: false }).steps), ...eigSteps(M13, 1, { check: false }).steps, ...eigSteps(M13, 2).steps,
        ...aug([[0, 1, 0, 1], [1, -1, 1, 1], [1, 0, 2, 3]], S`(b) Columns \((0,1,1)\), \((1,-1,0)\), \((0,1,2)\): solve`),
        S`Weights \(1,1,1\). (c) \(\vec x_5=(-1)^5${C(0, 1, 1)}+1^5${C(1, -1, 0)}+2^5${C(0, 1, 2)}=${C("0+1+0", "-1-1+32", "-1+0+64")}=${C(1, 30, 63)}\).`,
        S`(d) The \(2^k\) term dominates: \(\vec x_k\approx2^k(0,1,2)\), doubling each step along \((0,1,2)\).`],
      P(matPic(M13, { label: "A" }))),
    L3(S`A species has juveniles \(j_k\) and adults \(m_k\): each adult has 4 young per year, half the juveniles become adults, and adults survive. So \(\vec x_{k+1}=${M([[0, 4], ["0.5", 1]])}\vec x_k\), \(\vec x_k=(j_k,m_k)\).
(a) Find the eigenvalues and eigenvectors.
(b) Find \(\vec x_k\) when \(\vec x_0=(30,0)\).
(c) Compute \(\vec x_6\).
(d) Give the long-run growth rate and juvenile : adult ratio.`,
      S`(b) \(5\cdot2^k(2,1)+5(-1)^k(-4,1)\); (c) \((660,315)\); (d) doubles yearly, 2 : 1`,
      [S`(a) \(\lambda^2-\lambda-2=(\lambda-2)(\lambda+1)\). \(A-2I=${M([[-2, 4], ["0.5", -1]])}\): \((2,1)\). \(A+I=${M([[1, 4], ["0.5", 2]])}\): \((-4,1)\).`,
        S`(b) \(${am([[2, -4, 30], [1, 1, 0]])}\xrightarrow{R_1\leftrightarrow R_2}${am([[1, 1, 0], [2, -4, 30]])}\xrightarrow{R_2\to R_2-2R_1}${am([[1, 1, 0], [0, -6, 30]])}\): \(c_2=-5\), \(c_1=5\). \(\vec x_k=5\cdot2^k${C(2, 1)}-5(-1)^k${C(-4, 1)}\).`,
        S`(c) \(\vec x_6=320${C(2, 1)}-5${C(-4, 1)}=${C("640+20", "320-5")}=${C(660, 315)}\).`,
        S`(d) \(|2|\gt|-1|\): the population doubles each year, and \(\vec x_k\) lines up with \((2,1)\): two juveniles per adult.`],
      orbit([[0, 4], [0.5, 1]], [3, 0], 3, { w: 3.2, lines: [[2, 1]] })),
  ],
  "8.7": [
    L3(S`Let \(A=${M(S1)}\).
(a) Show that \((1,1,1)\), \((1,0,-1)\), \((1,-2,1)\) are mutually orthogonal eigenvectors and give the eigenvalues.
(b) Orthogonally diagonalise \(A=QDQ^T\).
(c) Find \([A]_{\mathcal B}\) for the basis \(\mathcal B\) of these three eigenvectors.
(d) Write \(A=\sum\lambda_i\vec q_i\vec q_i^T\) and check \(a_{11}\).`,
      S`\(\lambda=6,2,0\); \(Q\) has columns \(\tfrac1{\sqrt3}(1,1,1)\), \(\tfrac1{\sqrt2}(1,0,-1)\), \(\tfrac1{\sqrt6}(1,-2,1)\); \([A]_{\mathcal B}=\operatorname{diag}(6,2,0)\)`,
      [S`(a) \(${pv(S1, [1, 1, 1])}=6${C(1, 1, 1)}\), \(${pv(S1, [1, 0, -1])}=2${C(1, 0, -1)}\), \(${pv(S1, [1, -2, 1])}=0${C(1, -2, 1)}\). Dot products: \(1-1=0\), \(1-2+1=0\), \(1+0-1=0\).`,
        S`(b) \[Q=${M([["\\tfrac1{\\sqrt3}", "\\tfrac1{\\sqrt2}", "\\tfrac1{\\sqrt6}"], ["\\tfrac1{\\sqrt3}", 0, "-\\tfrac2{\\sqrt6}"], ["\\tfrac1{\\sqrt3}", "-\\tfrac1{\\sqrt2}", "\\tfrac1{\\sqrt6}"]])},\qquad D=${M([[6, 0, 0], [0, 2, 0], [0, 0, 0]])}.\]`,
        S`(c) Each basis vector is only scaled: \([A]_{\mathcal B}=D=\operatorname{diag}(6,2,0)\).`,
        S`(d) \(A=\tfrac63${M([[1, 1, 1], [1, 1, 1], [1, 1, 1]])}+\tfrac22${M([[1, 0, -1], [0, 0, 0], [-1, 0, 1]])}+0=${M(S1)}\); \(a_{11}=2+1=3\) ✓.`],
      P(matPic(S1, { label: "A" }))),
    L3(S`Let \(A=${M(S2)}\).
(a) Show that \((2,1,-2)\) is an eigenvector, and that \(-1\) is an eigenvalue.
(b) Find a basis of \(E_{-1}\) and make it orthogonal with Gram–Schmidt.
(c) Orthogonally diagonalise \(A\).`,
      S`\(\lambda=8\) and \(-1,-1\); \(Q\) has columns \(\tfrac13(2,1,-2)\), \(\tfrac1{\sqrt5}(1,-2,0)\), \(\tfrac1{3\sqrt5}(4,2,5)\), \(D=\operatorname{diag}(8,-1,-1)\)`,
      [S`(a) \(${pv(S2, [2, 1, -2])}=8${C(2, 1, -2)}\).`,
        ...lab("(b) ", eigSteps(S2, -1).steps),
        S`Gram–Schmidt: \(\vec w_1=(1,-2,0)\); \(\vec w_2=(1,0,1)-\tfrac{(1,0,1)\cdot(1,-2,0)}{5}(1,-2,0)=(1,0,1)-\tfrac15(1,-2,0)=\tfrac15(4,2,5)\); use \((4,2,5)\). Check: \((4,2,5)\cdot(1,-2,0)=0\) and \((4,2,5)\cdot(2,1,-2)=8+2-10=0\).`,
        S`(c) Norms \(3\), \(\sqrt5\), \(\sqrt{45}=3\sqrt5\): \[Q=${M([["\\tfrac23", "\\tfrac1{\\sqrt5}", "\\tfrac4{3\\sqrt5}"], ["\\tfrac13", "-\\tfrac2{\\sqrt5}", "\\tfrac2{3\\sqrt5}"], ["-\\tfrac23", 0, "\\tfrac5{3\\sqrt5}"]])},\qquad D=${M([[8, 0, 0], [0, -1, 0], [0, 0, -1]])}.\]`],
      P(matPic(S2, { label: "A" }))),
  ],
};
