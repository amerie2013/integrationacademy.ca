// LINALG1 chapter 8 — exam-length long-answer questions (2026-12 upgrade): one per topic, 9–17 marks, linked parts.
// Appended to WRITTEN in written.mjs (inserted by prompt, so the older questions stay). Row reductions come from
// xk.mjs (computed from the matrix shown); every stated eigenvector is re-checked here.
import { F } from "./bank/gen8.mjs";
import { am } from "./bank/la.mjs";
import { M, C, pv, redLine, assertEig, cols } from "./xk.mjs";

const S = String.raw;
const T = {
  1: "8.1 Eigenvectors and Eigenvalues", 2: "8.2 The Characteristic Equation", 3: "8.3 Eigenspaces and Multiplicity", 4: "8.4 Diagonalisation",
  5: "8.5 Powers and Dynamical Systems", 6: "8.6 Complex Eigenvalues", 7: "8.7 Symmetric Matrices",
};
const W = (t, points, prompt, feedback, fig) => ({ topic: T[t], difficulty: "hard", points, prompt: prompt.replace(/\\\(|\\\)/g, "$"), feedback: feedback.replace(/\\\(|\\\)/g, "$"), kind: "long_answer", answer: null, choices: null, fig });
const D = (m) => S`\left|\begin{array}{${"c".repeat(m[0].length)}}${m.map((r) => r.join(" & ")).join(" \\\\ ")}\end{array}\right|`;

const M12 = [[0, -3, -1], [4, 7, -2], [6, 6, -5]];
const M3 = [[3, 1, 1], [2, 4, 1], [-4, -4, -1]];
const D3 = [[1, -1, 2], [3, -4, 3], [4, -5, 3]];
const M8 = [[-4, 3, -3], [-1, 2, -1], [5, -3, 4]];
const W86 = [[1, 0, 0], [2, 2, -1], [1, 1, 2]];
const W87 = [[3, -1, -1], [-1, 3, 1], [-1, 1, 5]];
assertEig(M12, cols([2, -1, 1], [1, 0, 2], [1, -1, 0]), [1, -2, 3]);
assertEig(M3, cols([1, 0, -2], [1, -1, 0], [0, 1, -1]), [1, 2, 3]);
assertEig(M8, cols([1, 0, -1], [0, 1, 1], [1, 1, -1]), [-1, 1, 2]);
assertEig(W87, cols([1, 1, 0], [1, -1, 1], [1, -1, -2]), [2, 3, 6]);

export const WX = [
  W(1, 10, S`Let \(A=${M(M12)}\), whose eigenvalues are \(1\), \(-2\) and \(3\). (a) Find a basis of each eigenspace. [6] (b) Explain why the three eigenvectors form a basis of \(\mathbb R^3\). [2] (c) Write \(\vec x=(4,-2,3)\) in this basis and compute \(A^2\vec x\) without forming \(A^2\). [2]`,
    S`(a) \(\lambda=1\): ${redLine(M12, 1)} \(E_1=\operatorname{span}\{(2,-1,1)\}\). \(\lambda=-2\): ${redLine(M12, -2)} \(E_{-2}=\operatorname{span}\{(1,0,2)\}\). \(\lambda=3\): ${redLine(M12, 3)} \(E_3=\operatorname{span}\{(1,-1,0)\}\). Check: \(${pv(M12, [1, -1, 0])}=3${C(1, -1, 0)}\). (b) They belong to distinct eigenvalues, so they are independent; three independent vectors in \(\mathbb R^3\) form a basis (\(\det P=${D([[2, 1, 1], [-1, 0, -1], [1, 2, 0]])}=1\ne0\)). (c) \(\vec x=(2,-1,1)+(1,0,2)+(1,-1,0)\) (entries \(2+1+1=4\), \(-1+0-1=-2\), \(1+2+0=3\)). \(A^2\vec x=1^2${C(2, -1, 1)}+(-2)^2${C(1, 0, 2)}+3^2${C(1, -1, 0)}=${C("2+4+9", "-1+0-9", "1+8+0")}=${C(15, -10, 9)}\). [6: 2 per eigenspace; 2; 2.]`,
    F.mat(M12, { label: "A" })),
  W(2, 10, S`Let \(A=${M(M3)}\). (a) Find the characteristic polynomial by cofactor expansion along row 1 and factor it. [4] (b) State the eigenvalues and check them with \(\operatorname{tr}A\) and \(\det A\). [2] (c) Find an eigenvector for each eigenvalue. [4]`,
    S`(a) \(p(\lambda)=(3-\lambda)${D([["4-\\lambda", 1], [-4, "-1-\\lambda"]])}-1${D([[2, 1], [-4, "-1-\\lambda"]])}+1${D([[2, "4-\\lambda"], [-4, -4]])}\). Minors: \((4-\lambda)(-1-\lambda)+4=\lambda^2-3\lambda\); \(2(-1-\lambda)+4=2-2\lambda\); \(-8+4(4-\lambda)=8-4\lambda\). So \(p(\lambda)=-\lambda(\lambda-3)^2+(2\lambda-2)+(8-4\lambda)=-\lambda(\lambda-3)^2-2(\lambda-3)=-(\lambda-3)(\lambda^2-3\lambda+2)=-(\lambda-1)(\lambda-2)(\lambda-3)\). (b) \(1,2,3\): sum \(6=3+4-1\) ✓, product \(6=p(0)=\det A\) ✓. (c) \(\lambda=1\): ${redLine(M3, 1)} \((1,0,-2)\). \(\lambda=2\): ${redLine(M3, 2)} \((1,-1,0)\). \(\lambda=3\): ${redLine(M3, 3)} \((0,1,-1)\). Check \(${pv(M3, [0, 1, -1])}=3${C(0, 1, -1)}\). [4; 2; 4.]`,
    F.mat(M3, { label: "A" })),
  W(3, 9, S`\(A=${M(D3)}\) has eigenvalues \(-1,-1,2\). (a) Check these with \(\operatorname{tr}A\) and \(\det A\). [2] (b) Find a basis of each eigenspace and the geometric multiplicities. [5] (c) Is \(A\) diagonalisable? Justify. [2]`,
    S`(a) \(\operatorname{tr}A=1-4+3=0=-1-1+2\) ✓. \(\det A=1(-12+15)+1(9-12)+2(-15+16)=3-3+2=2=(-1)(-1)(2)\) ✓. (b) \(\lambda=-1\): ${redLine(D3, -1)} Rank 2: \(E_{-1}=\operatorname{span}\{(1,0,-1)\}\), geometric multiplicity 1. \(\lambda=2\): ${redLine(D3, 2)} \(E_2=\operatorname{span}\{(1,1,1)\}\), multiplicity 1. Check \(${pv(D3, [1, 0, -1])}=-1${C(1, 0, -1)}\). (c) No: \(\lambda=-1\) has algebraic multiplicity 2 but geometric multiplicity 1, so there are only 2 independent eigenvectors in \(\mathbb R^3\). [2; 5; 2.]`,
    F.mat(D3, { label: "A" })),
  W(4, 10, S`Let \(A=${M(M8)}\), with eigenvalues \(-1\), \(1\), \(2\). (a) Find all eigenvectors of \(A\). [6] (b) Is \(A\) diagonalisable? If so, give \(P\), \(D\) and \(P^{-1}\), and check \(AP=PD\). [3] (c) Find \(\det A\) from \(D\). [1]`,
    S`(a) \(\lambda=-1\): ${redLine(M8, -1)} all nonzero multiples of \((1,0,-1)\). \(\lambda=1\): ${redLine(M8, 1)} multiples of \((0,1,1)\). \(\lambda=2\): ${redLine(M8, 2)} multiples of \((1,1,-1)\). (b) Three distinct eigenvalues, so yes: \(P=${M([[1, 0, 1], [0, 1, 1], [-1, 1, -1]])}\), \(D=\operatorname{diag}(-1,1,2)\), and \([P\mid I]\) reduces to \(P^{-1}=${M([[2, -1, 1], [1, 0, 1], [-1, 1, -1]])}\). \(AP=${M(M8)}${M([[1, 0, 1], [0, 1, 1], [-1, 1, -1]])}=${M([[-1, 0, 2], [0, 1, 2], [1, 1, -2]])}=PD\) ✓. (c) \(\det A=(-1)(1)(2)=-2\). [2 per eigenvalue; 3; 1.]`,
    F.mat(M8, { label: "A" })),
  W(5, 17, S`A city's bike-share has two zones. Each day 80% of the bikes in North stay in North and 20% end the day in South; 10% of the bikes in South move to North and 90% stay. Today there are 600 bikes in North and 300 in South. (a) Write the daily transition matrix \(M\). [2] (b) Diagonalise \(M\). [6] (c) How many bikes are in each zone after 3 days? [4] (d) Find \(\lim_{k\to\infty}M^k\). [3] (e) What are the long-run numbers in each zone? [2]`,
    S`(a) \(M=${M([["0.8", "0.1"], ["0.2", "0.9"]])}\), \(\vec x_{k+1}=M\vec x_k\), \(\vec x_0=(600,300)\). (b) \(\operatorname{tr}M=1.7\), \(\lambda_1=1\Rightarrow\lambda_2=0.7\). \(M-I\) times 10: \(${M([[-2, 1], [2, -1]])}\xrightarrow{R_2\to R_2+R_1}${M([[-2, 1], [0, 0]])}\): \((1,2)\). \(M-0.7I=${M([["0.1", "0.1"], ["0.2", "0.2"]])}\): \((1,-1)\). \(P=${M([[1, 1], [2, -1]])}\), \(D=${M([[1, 0], [0, "0.7"]])}\), \(\det P=-3\), \(P^{-1}=\tfrac13${M([[1, 1], [2, -1]])}\). (c) \(${am([[1, 1, 600], [2, -1, 300]])}\xrightarrow{R_2\to R_2-2R_1}${am([[1, 1, 600], [0, -3, -900]])}\): \(c_2=300\), \(c_1=300\). \(\vec x_3=300${C(1, 2)}+300(0.7)^3${C(1, -1)}=${C("300+102.9", "600-102.9")}=${C("402.9", "497.1")}\): about 403 in North and 497 in South. (d) \(\lim M^k=P${M([[1, 0], [0, 0]])}P^{-1}=${M([[1, 0], [2, 0]])}\cdot\tfrac13${M([[1, 1], [2, -1]])}=${M([["\\tfrac13", "\\tfrac13"], ["\\tfrac23", "\\tfrac23"]])}\). (e) \(\lim\vec x_k=${M([["\\tfrac13", "\\tfrac13"], ["\\tfrac23", "\\tfrac23"]])}${C(600, 300)}=${C(300, 600)}\): 300 in North, 600 in South. [2; 6; 4; 3; 2.]`,
    F.orb([[0.8, 0.1], [0.2, 0.9]], [0.667, 0.333], 8, { lines: [[1, 2]] })),
  W(6, 9, S`Let \(A=${M(W86)}\). (a) Find the eigenvalues. [2] (b) Find a real eigenvector for the real eigenvalue. [2] (c) Find an eigenvector for \(\lambda=2-i\), split it into real and imaginary parts, and write \(A=PCP^{-1}\) with \(C\) block diagonal. [4] (d) Describe what \(A\) does to vectors in the plane spanned by those two parts. [1]`,
    S`(a) Expand along row 1: \((1-\lambda)\big[(2-\lambda)^2+1\big]\): \(\lambda=1\), \(2\pm i\). (b) ${redLine(W86, 1)} \((2,-3,1)\); check \(${pv(W86, [2, -3, 1])}=${C(2, -3, 1)}\) ✓. (c) \(A-(2-i)I=${M([["-1+i", 0, 0], [2, "i", -1], [1, 1, "i"]])}\): row 1 gives \(x_1=0\), row 2 gives \(x_3=ix_2\): \(\vec v=(0,1,i)=(0,1,0)+i(0,0,1)\). Check: \(A\vec v=(0,\ 2-i,\ 1+2i)=(2-i)(0,1,i)\) ✓. \(P=${M([[2, 0, 0], [-3, 1, 0], [1, 0, 1]])}\), \(C=${M([[1, 0, 0], [0, 2, -1], [0, 1, 2]])}\); \(AP=${M([[2, 0, 0], [-3, 2, -1], [1, 1, 2]])}=PC\) ✓. (d) On that plane \(A\) rotates by \(\arctan\tfrac12\approx26.57^\circ\) and scales by \(|2-i|=\sqrt5\): outward spirals. [2; 2; 4; 1.]`,
    F.mat(W86, { label: "A" })),
  W(7, 11, S`Let \(A=${M(W87)}\). (a) Show that \((1,1,0)\), \((1,-1,1)\), \((1,-1,-2)\) are mutually orthogonal eigenvectors of \(A\) and give their eigenvalues. [3] (b) Orthogonally diagonalise \(A=QDQ^T\). [3] (c) For the basis \(\mathcal B\) of these eigenvectors, state \([A]_{\mathcal B}\). [1] (d) Find the maximum and minimum of \(\vec x^TA\vec x\) on the unit sphere and where they occur. [2] (e) Use \(A^{-1}=QD^{-1}Q^T\) to find the \((1,1)\) entry of \(A^{-1}\). [2]`,
    S`(a) \(${pv(W87, [1, 1, 0])}=2${C(1, 1, 0)}\); \(${pv(W87, [1, -1, 1])}=3${C(1, -1, 1)}\); \(${pv(W87, [1, -1, -2])}=6${C(1, -1, -2)}\). Dots: \(1-1+0=0\), \(1-1+0=0\), \(1+1-2=0\). (b) \(Q=${M([["\\tfrac1{\\sqrt2}", "\\tfrac1{\\sqrt3}", "\\tfrac1{\\sqrt6}"], ["\\tfrac1{\\sqrt2}", "-\\tfrac1{\\sqrt3}", "-\\tfrac1{\\sqrt6}"], [0, "\\tfrac1{\\sqrt3}", "-\\tfrac2{\\sqrt6}"]])}\), \(D=\operatorname{diag}(2,3,6)\). (c) \([A]_{\mathcal B}=D=\operatorname{diag}(2,3,6)\). (d) Max 6 at \(\pm\tfrac1{\sqrt6}(1,-1,-2)\); min 2 at \(\pm\tfrac1{\sqrt2}(1,1,0)\). (e) \(A^{-1}=\tfrac12\cdot\tfrac12${M([[1, 1, 0], [1, 1, 0], [0, 0, 0]])}+\tfrac13\cdot\tfrac13${M([[1, -1, 1], [-1, 1, -1], [1, -1, 1]])}+\tfrac16\cdot\tfrac16${M([[1, -1, -2], [-1, 1, 2], [-2, 2, 4]])}\), so \((A^{-1})_{11}=\tfrac14+\tfrac19+\tfrac1{36}=\tfrac{9+4+1}{36}=\tfrac7{18}\). [3; 3; 1; 2; 2.]`,
    F.mat(W87, { label: "A" })),
];
