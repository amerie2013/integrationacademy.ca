// LINALG1 chapter 8 — exam-level Hard level for the lessons (2026-12 upgrade). Each topic gives one new worked
// challenge (`item`, replacing the old first challenge; 8.6 keeps its own) and 3 chained hard practice questions.
// All eigen-work is computed by xk.mjs from the matrix shown, so the steps cannot disagree with the numbers.
import { q, num } from "./lib.mjs";
import { steps, autoPlan, am } from "./bank/la.mjs";
import { M, C, pv, eigSteps, redSteps } from "./xk.mjs";

const S = String.raw;
const D = (m) => S`\left|\begin{array}{${"c".repeat(m[0].length)}}${m.map((r) => r.join(" & ")).join(" \\\\ ")}\end{array}\right|`;
const aug = (rows, intro = "Solve for the weights") => steps(rows, autoPlan(rows, { cols: rows[0].length - 1 }), { intro }).steps;

// ---------- 8.1 ----------
const A81 = [[2, 0, 0], [-3, 2, 3], [-3, 0, 5]];
const A81b = [[-1, 4, -4], [-4, 7, -4], [-4, 4, -1]];
export const H81 = {
  item: ["Eigenvectors, an eigenspace and a power", S`Let \(A=${M(A81)}\). (a) Which of \(\vec u=(1,1,1)\), \(\vec w=(0,1,1)\), \(\vec z=(1,1,0)\) are eigenvectors? (b) Show that \(2\) is an eigenvalue and find a basis of \(E_2\). (c) Compute \(A^4(1,2,2)\) without multiplying four matrices.`,
    [S`(a) \[${pv(A81, [1, 1, 1])}=2${C(1, 1, 1)},\qquad ${pv(A81, [0, 1, 1])}=5${C(0, 1, 1)}.\]`,
      S`\[${pv(A81, [1, 1, 0])},\] which is not a multiple of \((1,1,0)\). So \(\vec u\) (\(\lambda=2\)) and \(\vec w\) (\(\lambda=5\)) are eigenvectors; \(\vec z\) is not.`,
      ...eigSteps(A81, 2).steps.map((s, i) => (i ? s : "(b) " + s)),
      S`(c) \((1,2,2)=\vec u+\vec w\), so \(A^4(1,2,2)=2^4\vec u+5^4\vec w=16${C(1, 1, 1)}+625${C(0, 1, 1)}=${C(16, 641, 641)}\).`],
    S`(a) \(\vec u\) (λ = 2) and \(\vec w\) (λ = 5); (b) \(E_2=\operatorname{span}\{(0,1,0),(1,0,1)\}\); (c) \((16,641,641)\)`],
  qs: [
    q("hard", S`\((1,1,1)\) is an eigenvector of \(A=${M(A81b)}\). Find its eigenvalue for the matrix \(A^2+2A\).`, num(-1),
      "Find λ from A(1,1,1) first, then use λ² + 2λ.", [S`\(${pv(A81b, [1, 1, 1])}=-1${C(1, 1, 1)}\), so \(\lambda=-1\).`, S`For \(A^2+2A\): \(\lambda^2+2\lambda=1-2=-1\).`], S`\(-1\)`),
    q("hard", S`For the same \(A=${M(A81b)}\), find \(\dim E_3\).`, num(2),
      "Row reduce A − 3I and count free variables.", [...redSteps(A81b, 3), S`Rank 1, so \(\dim E_3=3-1=2\).`], S`\(2\)`),
    q("hard", S`For the same \(A\), \((1,1,0)\) and \((0,1,1)\) are eigenvectors for \(\lambda=3\). Find the second entry of \(A^3(2,3,2)\).`, num(53),
      "Write (2, 3, 2) with eigenvectors.", [S`\(${pv(A81b, [1, 1, 0])}=3${C(1, 1, 0)}\), \(${pv(A81b, [0, 1, 1])}=3${C(0, 1, 1)}\).`, S`\((2,3,2)=(1,1,0)+(0,1,1)+(1,1,1)\), so \(A^3(2,3,2)=27${C(1, 1, 0)}+27${C(0, 1, 1)}+(-1)^3${C(1, 1, 1)}=${C(26, 53, 26)}\).`], S`\(53\)`),
  ],
};

// ---------- 8.2 ----------
const A82 = [[3, -4, 2], [2, -4, 3], [4, -10, 7]];
const M11 = [[3, -4, -4], [1, -1, -3], [-1, 2, 4]];
export const H82 = {
  item: ["A full 3 × 3 characteristic polynomial", S`For \(A=${M(A82)}\): (a) find \(p(\lambda)=\det(A-\lambda I)\) by cofactor expansion and factor it; (b) check the eigenvalues with the trace and the determinant; (c) find an eigenvector for the largest eigenvalue.`,
    [S`(a) Expand along row 1: \[p(\lambda)=${D([["3-\\lambda", -4, 2], [2, "-4-\\lambda", 3], [4, -10, "7-\\lambda"]])}=(3-\lambda)${D([["-4-\\lambda", 3], [-10, "7-\\lambda"]])}+4${D([[2, 3], [4, "7-\\lambda"]])}+2${D([[2, "-4-\\lambda"], [4, -10]])}.\]`,
      S`The three minors: \((-4-\lambda)(7-\lambda)+30=\lambda^2-3\lambda+2\); \(2(7-\lambda)-12=2-2\lambda\); \(-20-4(-4-\lambda)=4\lambda-4\).`,
      S`\(p(\lambda)=(3-\lambda)(\lambda^2-3\lambda+2)+(8-8\lambda)+(8\lambda-8)=(3-\lambda)(\lambda-1)(\lambda-2)\).`,
      S`(b) Eigenvalues \(1,2,3\). Sum \(6=3-4+7=\operatorname{tr}A\) ✓. Product \(6=p(0)=\det A\) ✓.`,
      ...eigSteps(A82, 3).steps.map((s, i) => (i ? s : "(c) " + s))],
    S`\(p(\lambda)=(3-\lambda)(\lambda-1)(\lambda-2)\); \(\lambda=1,2,3\); \(E_3=\operatorname{span}\{(1,2,4)\}\)`],
  qs: [
    q("hard", S`\(\lambda=1\) is an eigenvalue of \(A=${M(M11)}\). Use the trace and the determinant to find its largest eigenvalue.`, num(3),
      "The other two eigenvalues have sum tr A − 1 and product det A.", [S`\(\operatorname{tr}A=3-1+4=6\). \(\det A=3(-4+6)+4(4-3)-4(2-1)=6\).`, S`The other two: sum \(5\), product \(6\): \(\lambda^2-5\lambda+6=(\lambda-2)(\lambda-3)\).`], S`\(3\)`),
    q("hard", S`For which \(k\) is \(2\) an eigenvalue of \(${M([["k", 1, 2], [1, 0, 1], [2, 1, 4]])}\)?`, num(4),
      "Set det(A − 2I) = 0.", [S`\(\det(A-2I)=${D([["k-2", 1, 2], [1, -2, 1], [2, 1, 2]])}=(k-2)(-4-1)-1(2-2)+2(1+4)=-5(k-2)+10\).`, S`\(-5(k-2)+10=0\Rightarrow k=4\).`], S`\(4\)`),
    q("hard", S`A \(3\times3\) matrix has \(\operatorname{tr}A=6\), \(\det A=-6\) and eigenvalue \(1\). Find its largest eigenvalue.`, num(6),
      "The other two have sum 5 and product −6.", [S`\(\lambda^2-5\lambda-6=(\lambda-6)(\lambda+1)\): eigenvalues \(1,6,-1\).`], S`\(6\)`),
  ],
};

// ---------- 8.3 ----------
const A83 = [[7, -3, -3], [3, 1, -3], [3, -3, 1]];
const D1 = [[-2, 4, -3], [-4, 6, -3], [-3, 3, -1]];
const M17 = [[-1, 0, 2], [-4, 3, 2], [-4, 0, 5]];
export const H83 = {
  item: ["Eigenspaces of a repeated eigenvalue", S`\(A=${M(A83)}\) has eigenvalues \(4,4,1\). (a) Find a basis of each eigenspace. (b) State the algebraic and geometric multiplicities. (c) Does \(A\) have an eigenbasis? If so, write \(\vec x=(4,2,3)\) in it and find \(A\vec x\) from the eigenvalues.`,
    [...eigSteps(A83, 4).steps.map((s, i) => (i ? s : "(a) " + s)),
      ...eigSteps(A83, 1).steps,
      S`(b) \(\lambda=4\): algebraic 2, geometric 2. \(\lambda=1\): algebraic 1, geometric 1.`,
      ...aug([[1, 1, 1, 4], [1, 0, 1, 2], [0, 1, 1, 3]], "(c) Yes: three independent eigenvectors. Solve for the weights"),
      S`\(c_1=1\), \(c_2=2\), \(c_3=1\): \(\vec x=(1,1,0)+2(1,0,1)+(1,1,1)\), so \(A\vec x=4(1,1,0)+8(1,0,1)+(1,1,1)=(13,5,9)\). Check: \(${pv(A83, [4, 2, 3])}\) ✓.`],
    S`\(E_4=\operatorname{span}\{(1,1,0),(1,0,1)\}\), \(E_1=\operatorname{span}\{(1,1,1)\}\); multiplicities 2/2 and 1/1; \(A\vec x=(13,5,9)\)`],
  qs: [
    q("hard", S`\(A=${M(D1)}\) has eigenvalues \(2,2,-1\). Find the geometric multiplicity of \(\lambda=2\).`, num(1),
      "rank(A − 2I).", [...redSteps(D1, 2), S`Rank 2, so \(\dim E_2=1\) (less than the algebraic multiplicity 2: defective).`], S`\(1\)`),
    q("hard", S`\(A=${M(M17)}\) has eigenvalues \(3,3,1\). Find \(\dim E_3\).`, num(2),
      "rank(A − 3I).", [...redSteps(M17, 3), S`Rank 1, so \(\dim E_3=2\).`], S`\(2\)`),
    q("hard", S`For which \(a\) is \(\dim E_2=2\) for \(${M([[2, "a", 1], [0, 2, 0], [0, 0, 3]])}\)?`, num(0),
      "Row reduce A − 2I.", [S`\(A-2I=${M([[0, "a", 1], [0, 0, 0], [0, 0, 1]])}\xrightarrow{R_1\to R_1-R_3}${M([[0, "a", 0], [0, 0, 0], [0, 0, 1]])}\).`, S`Rank 1 only when \(a=0\); then \(\dim E_2=2\).`], S`\(0\)`),
  ],
};

// ---------- 8.4 ----------
const A84 = [[8, -5, 5], [14, -9, 10], [4, -2, 3]];
const M2 = [[-1, 8, -4], [-2, 8, -3], [-2, 6, -1]];
export const H84 = {
  item: ["Diagonalise a 3 × 3 matrix from its eigenvalues", S`\(A=${M(A84)}\) has eigenvalues \(-2,1,3\). (a) Find an eigenvector for each. (b) Diagonalise \(A\): give \(P\), \(D\) and check \(AP=PD\). (c) Read \(\det A\) and \(\operatorname{tr}A\) from \(D\).`,
    [...eigSteps(A84, -2, { check: false }).steps.map((s, i) => (i ? s : "(a) " + s)),
      ...eigSteps(A84, 1, { check: false }).steps,
      ...eigSteps(A84, 3, { check: false }).steps,
      S`(b) Three distinct eigenvalues, so yes. \[P=${M([[1, 0, 1], [2, 1, 2], [0, 1, 1]])},\qquad D=${M([[-2, 0, 0], [0, 1, 0], [0, 0, 3]])}.\]`,
      S`\[AP=${M(A84)}${M([[1, 0, 1], [2, 1, 2], [0, 1, 1]])}=${M([[-2, 0, 3], [-4, 1, 6], [0, 1, 3]])}=PD.\]`,
      S`(c) \(\det A=(-2)(1)(3)=-6\) and \(\operatorname{tr}A=-2+1+3=2=8-9+3\) ✓.`],
    S`\(P=${M([[1, 0, 1], [2, 1, 2], [0, 1, 1]])}\), \(D=\operatorname{diag}(-2,1,3)\); \(\det A=-6\), \(\operatorname{tr}A=2\)`],
  qs: [
    q("hard", S`\(A=${M(M2)}=PDP^{-1}\) with \(D=\operatorname{diag}(1,2,3)\). The first column of \(P\) has third entry 1. Find its first entry.`, num(2),
      "The first column spans E₁.", [...redSteps(M2, 1), S`\(E_1=\operatorname{span}\{(2,1,1)\}\).`], S`\(2\)`),
    q("hard", S`\(A\) has eigenvectors \((1,1,0)\), \((0,1,1)\), \((1,1,1)\) for \(\lambda=2,-1,1\). Find \(a_{13}\).`, num(-1),
      "A = PDP⁻¹.", [S`\(P=${M([[1, 0, 1], [1, 1, 1], [0, 1, 1]])}\), \(P^{-1}=${M([[0, 1, -1], [-1, 1, 0], [1, -1, 1]])}\), \(PD=${M([[2, 0, 1], [2, -1, 1], [0, -1, 1]])}\).`, S`\(A=PDP^{-1}=${M([[1, 1, -1], [2, 0, -1], [2, -2, 1]])}\).`], S`\(-1\)`),
    q("hard", S`A \(3\times3\) matrix has eigenvalues \(2,2,-1\) and \(\operatorname{rank}(A-2I)=2\). How many linearly independent eigenvectors does it have?`, num(2),
      "dim E₂ + dim E₋₁.", [S`\(\dim E_2=3-2=1\), \(\dim E_{-1}=1\): only 2 (not diagonalisable).`], S`\(2\)`),
  ],
};

// ---------- 8.5 ----------
export const H85 = {
  item: ["A Markov model with real numbers", S`Each year 85% of a city's transit riders keep riding and 15% switch to driving; 5% of drivers switch to transit and 95% keep driving. Now there are 120 000 riders and 280 000 drivers. (a) Write the transition matrix \(M\). (b) Diagonalise \(M\). (c) Find the numbers in 3 years. (d) Find \(\lim M^k\) and the long-run numbers.`,
    [S`(a) Columns = where this year's riders / drivers go: \(M=${M([["0.85", "0.05"], ["0.15", "0.95"]])}\), \(\vec x_{k+1}=M\vec x_k\), \(\vec x_0=(120000,\ 280000)\).`,
      S`(b) \(\operatorname{tr}M=1.8\) and \(\lambda_1=1\), so \(\lambda_2=0.8\). \(M-I=${M([["-0.15", "0.05"], ["0.15", "-0.05"]])}\); times 20: \(${M([[-3, 1], [3, -1]])}\xrightarrow{R_2\to R_2+R_1}${M([[-3, 1], [0, 0]])}\): \((1,3)\).`,
      S`\(M-0.8I=${M([["0.05", "0.05"], ["0.15", "0.15"]])}\): \((1,-1)\). \(P=${M([[1, 1], [3, -1]])}\), \(D=${M([[1, 0], [0, "0.8"]])}\), \(\det P=-4\), \(P^{-1}=\tfrac14${M([[1, 1], [3, -1]])}\).`,
      S`(c) Weights \(P\vec c=\vec x_0\): \(${am([[1, 1, 120000], [3, -1, 280000]])}\xrightarrow{R_2\to R_2-3R_1}${am([[1, 1, 120000], [0, -4, -80000]])}\): \(c_2=20000\), \(c_1=100000\).`,
      S`\(\vec x_3=100000${C(1, 3)}+20000(0.8)^3${C(1, -1)}=${C("100000+10240", "300000-10240")}=${C(110240, 289760)}\).`,
      S`(d) \(D^k\to\operatorname{diag}(1,0)\): \(\lim M^k=P${M([[1, 0], [0, 0]])}P^{-1}=${M([[1, 0], [3, 0]])}\cdot\tfrac14${M([[1, 1], [3, -1]])}=${M([["0.25", "0.25"], ["0.75", "0.75"]])}\). Long run: \(400000(0.25,0.75)=(100000,\ 300000)\).`],
    S`\(\vec x_3=(110240,\ 289760)\); long run 100 000 riders and 300 000 drivers`],
  qs: [
    q("hard", S`Each year 70% of renters keep renting and 30% buy; 20% of owners return to renting and 80% stay owners. Start: 50 000 renters, 50 000 owners. How many renters after 2 years?`, num(42500),
      "Eigenvalues 1 and 0.5; steady state (0.4, 0.6).", [S`\(M=${M([["0.7", "0.2"], ["0.3", "0.8"]])}\), \(\lambda_2=1.5-1=0.5\), steady state \((0.4,0.6)\) from \(M-I\).`, S`\(\vec x_0=100000(0.4,0.6)+c(1,-1)\): \(c=50000-40000=10000\). Renters: \(40000+10000(0.5)^2=42500\).`], S`\(42500\)`),
    q("hard", S`For the same renters/owners matrix, find the \((2,1)\) entry of \(\lim M^k\). (Decimal.)`, num(0.6, 0.001),
      "Every column of the limit is the steady state.", [S`\(\lim M^k=${M([["0.4", "0.4"], ["0.6", "0.6"]])}\).`], S`\(0.6\)`),
    q("hard", S`Same model. After how many whole years does the number of renters first fall below 40 100?`, num(7),
      "Renters = 40 000 + 10 000(0.5)ᵏ.", [S`Need \(10000(0.5)^k\lt100\), i.e. \(0.5^k\lt0.01\).`, S`\(0.5^6=0.015625\), \(0.5^7=0.0078125\): \(k=7\).`], S`\(7\)`),
  ],
};

// ---------- 8.6 (not on a typical final: practice only) ----------
export const H86 = {
  qs: [
    q("hard", S`Find \(|\lambda|\) for the eigenvalues of \(${M([[4, -5], [2, 2]])}\). (4 decimals)`, num(4.2426, 0.001),
      "|λ|² = det A for a complex pair.", [S`\(\lambda^2-6\lambda+18=0\): \(\lambda=3\pm3i\), \(|\lambda|=\sqrt{9+9}=\sqrt{18}\approx4.243\).`], S`\(4.2426\)`),
    q("hard", S`\(A=${M([[2, 0, 0], [1, 1, -2], [3, 2, 1]])}\). Expand \(\det(A-\lambda I)\) along row 1 and find the modulus of the non-real eigenvalues. (4 decimals)`, num(2.2361, 0.001),
      "Row 1 has one nonzero entry.", [S`\(\det(A-\lambda I)=(2-\lambda)\big[(1-\lambda)^2+4\big]\).`, S`\(\lambda=2\) and \(\lambda=1\pm2i\); \(|1\pm2i|=\sqrt5\approx2.236\).`], S`\(2.2361\)`),
    q("hard", S`\(C=${M([[1, "-\\sqrt3"], ["\\sqrt3", 1]])}\). Find the smallest \(k\ge1\) with \(C^k\) a real multiple of \(I\).`, num(3),
      "r = 2, φ = 60°.", [S`\(C=2${M([["\\cos60^\\circ", "-\\sin60^\\circ"], ["\\sin60^\\circ", "\\cos60^\\circ"]])}\); \(C^k\) rotates by \(60k^\circ\).`, S`A multiple of \(I\) needs \(60k\) a multiple of 180: \(k=3\), \(C^3=-8I\).`], S`\(3\)`),
  ],
};

// ---------- 8.7 ----------
const L87 = [[4, 0, 2], [0, 4, 2], [2, 2, 2]];
export const H87 = {
  item: ["Orthogonal diagonalisation from given eigenvectors", S`A symmetric matrix \(A\) has eigenvectors \(\vec u_1=(1,1,1)\), \(\vec u_2=(1,-1,0)\), \(\vec u_3=(1,1,-2)\) with eigenvalues \(6,4,0\). (a) Check that they are orthogonal. (b) Give \(Q\) and \(D\) with \(A=QDQ^T\), and find \(A\). (c) If \(\mathcal B=\{\vec u_1,\vec u_2,\vec u_3\}\), what is \([A]_{\mathcal B}\)? (d) Find the maximum of \(\vec x^TA\vec x\) on the unit sphere.`,
    [S`(a) \(\vec u_1\cdot\vec u_2=1-1+0=0\), \(\vec u_1\cdot\vec u_3=1+1-2=0\), \(\vec u_2\cdot\vec u_3=1-1+0=0\).`,
      S`(b) Normalise: \(\|\vec u_1\|=\sqrt3\), \(\|\vec u_2\|=\sqrt2\), \(\|\vec u_3\|=\sqrt6\). \[Q=${M([["\\tfrac1{\\sqrt3}", "\\tfrac1{\\sqrt2}", "\\tfrac1{\\sqrt6}"], ["\\tfrac1{\\sqrt3}", "-\\tfrac1{\\sqrt2}", "\\tfrac1{\\sqrt6}"], ["\\tfrac1{\\sqrt3}", 0, "-\\tfrac2{\\sqrt6}"]])},\qquad D=${M([[6, 0, 0], [0, 4, 0], [0, 0, 0]])}.\]`,
      S`\(A=QDQ^T=6\cdot\tfrac13\vec u_1\vec u_1^T+4\cdot\tfrac12\vec u_2\vec u_2^T+0=2${M([[1, 1, 1], [1, 1, 1], [1, 1, 1]])}+2${M([[1, -1, 0], [-1, 1, 0], [0, 0, 0]])}=${M(L87)}\).`,
      S`Check: \(${pv(L87, [1, 1, -2])}=0\vec u_3\) ✓ and \(${pv(L87, [1, 1, 1])}=6\vec u_1\) ✓.`,
      S`(c) In the eigenbasis \(A\) just scales each basis vector: \([A]_{\mathcal B}=D=\operatorname{diag}(6,4,0)\).`,
      S`(d) With \(\vec x=Q\vec y\), \(\vec x^TA\vec x=6y_1^2+4y_2^2+0y_3^2\le6\) on the unit sphere: maximum \(6\) at \(\pm\tfrac1{\sqrt3}(1,1,1)\).`],
    S`\(A=${M(L87)}\); \([A]_{\mathcal B}=\operatorname{diag}(6,4,0)\); maximum 6`],
  qs: [
    q("hard", S`A symmetric \(3\times3\) matrix has eigenvalues \(5,5,-1\) with \(E_{-1}=\operatorname{span}\{(1,1,1)\}\). Find \(a_{11}\).`, num(3),
      "E₅ is the orthogonal complement: A = 5I − 6uuᵀ/3.", [S`\(A=5I+(-1-5)\tfrac{\vec u\vec u^T}{3}=5I-2${M([[1, 1, 1], [1, 1, 1], [1, 1, 1]])}\).`, S`\(a_{11}=5-2=3\).`], S`\(3\)`),
    q("hard", S`\(A=QDQ^T\) where the first column of \(Q\) is \(\tfrac17(2,3,6)\) and \(D=\operatorname{diag}(49,0,0)\). Find \(a_{23}\).`, num(18),
      "A = 49 q₁q₁ᵀ.", [S`\(A=49\cdot\tfrac1{49}${C(2, 3, 6)}${C(2, 3, 6)}^T\), so \(a_{23}=3\cdot6=18\).`], S`\(18\)`),
    q("hard", S`Find the maximum of \(3x_1^2+3x_2^2+3x_3^2+2x_1x_2+2x_1x_3+2x_2x_3\) on the unit sphere.`, num(5),
      "The largest eigenvalue of the symmetric matrix.", [S`\(A=${M([[3, 1, 1], [1, 3, 1], [1, 1, 3]])}=2I+J\); \(J\) has eigenvalues \(3,0,0\), so \(A\) has \(5,2,2\).`], S`\(5\)`),
  ],
};
