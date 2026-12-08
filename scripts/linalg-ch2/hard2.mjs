// LINALG1 chapter 2 — exam-level Hard level for the lessons (2026-12 upgrade): 3 chained hard practice questions per
// lesson, and new first worked challenges for 2.4 (a 3 × 5 system by Gauss–Jordan in vector form, homogeneous
// solution read off) and 2.6 (a 4 × 6 system: particular + homogeneous structure, dimension, product checks).
import { q, num, choice, vec, dir, sys } from "./lib.mjs";
import { steps, autoPlan, solve } from "./bank/la.mjs";
import { M, C, vecForm } from "./xk2.mjs";

const S = String.raw;
const red = (aug, intro) => steps(aug, autoPlan(aug, { cols: aug[0].length - 1 }), { intro }).steps;

// ---------- 2.1 ----------
const T21 = [[1, 1, 1, 100], [12, 8, 5, 900], [0, 1, -2, 0]];
export const H21 = { qs: [
  q("hard", S`\((1,2,0,1)\) and \((3,1,2,0)\) both solve a linear system. Every \(\vec p+t(\vec q-\vec p)\) is then a solution. Find \(x_1\) of the one with \(x_4=-1\).`, num(5),
    "x₄ = 1 − t.", [S`\(\vec q-\vec p=(2,-1,2,-1)\), so \(\vec x=(1+2t,\ 2-t,\ 2t,\ 1-t)\).`, S`\(x_4=1-t=-1\Rightarrow t=2\): \(\vec x=(5,0,4,-1)\).`], S`\(5\)`),
  q("hard", S`The planes \(x_1+x_2+x_3=6\), \(x_1-x_2+2x_3=5\), \(2x_1+3x_3=11\) meet in a line. Find \(x_1\) of the point of that line with \(x_3=0\). (Decimal.)`, num(5.5, 0.001),
    "Set x₃ = 0 in the first two equations.", [S`(Equation 3 = equation 1 + equation 2, so only two conditions remain.) With \(x_3=0\): \(x_1+x_2=6\), \(x_1-x_2=5\).`, S`Adding: \(2x_1=11\), \(x_1=5.5\), \(x_2=0.5\). Check eq. 3: \(11+0=11\) ✓.`], S`\(5.5\)`),
  q("hard", S`A theatre sold 100 tickets at 12 dollars (adult), 8 dollars (student) and 5 dollars (child), taking 900 dollars in total, with twice as many student tickets as child tickets. How many adult tickets were sold?`, num(40),
    "Unknowns a, s, c; the third equation is s − 2c = 0.", [...red(T21, S`Unknowns \(a,s,c\): \(a+s+c=100\), \(12a+8s+5c=900\), \(s-2c=0\)`), S`\((a,s,c)=(40,40,20)\). Check: \(480+320+100=900\) ✓.`], S`\(40\)`),
] };

// ---------- 2.2 ----------
const M22 = [[1, 2, -1, 3], [2, 3, 1, 4], [0, 1, 2, 5]];
const A22 = [[1, 1, 0, 1], [2, 1, 1, 0], [1, 0, 2, 1], [0, 1, 1, 2]], x22 = [1, -2, 0, 3];
const S22 = A22.map((r) => [...r, r.reduce((s, a, j) => s + a * x22[j], 0)]);
export const H22 = { qs: [
  q("hard", S`Apply \(R_2\to R_2-2R_1\), then \(R_3\to R_3+R_2\), then \(R_2\leftrightarrow R_3\) to \(${M(M22)}\). Find the \((2,3)\) entry of the result.`, num(5),
    "Do the operations in order.", [S`\(R_2-2R_1=(0,-1,3,-2)\); \(R_3+R_2=(0,0,5,3)\); after the swap row 2 is \((0,0,5,3)\).`], S`\(5\)`),
  q("hard", S`\(B=${M([[1, 2, 3], [0, 1, 4], [0, 0, 1]])}\) was obtained from \(A\) by \(R_2\to R_2-3R_1\) and then \(R_3\to R_3+2R_2\). Find \(a_{32}\).`, num(-2),
    "Undo the operations in reverse order.", [S`Undo the last: \(R_3\to R_3-2R_2\) gives \((0,0,1)-2(0,1,4)=(0,-2,-7)\).`, S`Undo the first: \(R_2\to R_2+3R_1=(3,7,13)\); row 3 is unaffected. \(a_{32}=-2\).`], S`\(-2\)`),
  q("hard", S`Solve \(${sys(S22)}\) with row operations. Enter \((x_1,x_2,x_3,x_4)\).`, vec(...x22),
    "Clear column 1 with R₁, then column 2, then back-substitute.", red(S22), S`\(${`(${x22.join(",")})`}\)`),
] };

// ---------- 2.3 ----------
const A23 = [[1, -2, 0, 1, 3], [2, -4, 1, 4, 5], [-1, 2, 1, 1, -3]];
export const H23 = { qs: [
  q("hard", S`Find the RREF of \(${M(A23)}\) and give its \((2,4)\) entry.`, num(2),
    "Pivots end up in columns 1, 3, 5.", steps(A23, autoPlan(A23, { cols: 5 }), { bar: false, intro: "Row reduce" }).steps, S`\(2\)`),
  q("hard", S`The augmented matrix of 4 equations in 5 unknowns has RREF with pivots in columns 1, 2, 4 and 6. How many solutions does the system have?`, choice(["none", "exactly one", "infinitely many", "exactly two"], 0),
    "Column 6 is the constants column.", [S`A pivot in the last column means a row \((0\ 0\ 0\ 0\ 0\mid1)\): a row that reads 0 = 1. Inconsistent.`], "none"),
  q("hard", S`The RREF of \([A\mid\vec b]\) is \(${am3([[1, 0, 2, 0, -1, 3], [0, 1, -1, 0, 2, 1], [0, 0, 0, 1, 4, -2]])}\). Find \(x_4\) for the solution with \(x_3=1\), \(x_5=-1\).`, num(2),
    "Row 3: x₄ + 4x₅ = −2.", [S`\(x_4=-2-4x_5=-2+4=2\).`], S`\(2\)`),
] };
function am3(r) { return S`\left[\begin{array}{ccccc|c}${r.map((x) => x.join(" & ")).join(" \\ ")}\end{array}\right]`; }

// ---------- 2.4 ----------
const S24 = [[1, 2, 1, 0, 1, 2], [2, 4, 1, 1, -3, 7], [1, 2, 0, 2, -7, 7]], V24 = vecForm(S24);
const T24 = [[1, 2, -1, 1, 3], [2, 5, 1, 3, 9], [1, 3, 2, 3, 7]], V24b = vecForm(T24);
export const H24 = {
  item: ["Five unknowns: vector form and the homogeneous solution", S`Solve by Gauss–Jordan elimination and write the solution in vector form: \[${sys(S24)}\] Then state the solution of the homogeneous system with the same coefficients, without further elimination, and its dimension.`,
    V24.steps, S`\(\vec x=(3,0,-1,2,0)+s(-2,1,0,0,0)+t(1,0,-2,3,1)\); homogeneous: \(s(-2,1,0,0,0)+t(1,0,-2,3,1)\), dimension 2`],
  qs: [
    q("hard", S`For the first challenge, find \(x_2\) of the solution with \(x_1=0\) and \(x_5=1\).`, num(2),
      "x₁ = 3 − 2s + t.", [S`\(t=x_5=1\): \(0=3-2s+1\Rightarrow s=2\), so \(x_2=s=2\).`], S`\(2\)`),
    q("hard", S`In the second challenge take \(k=-2\). How many solutions does the system have?`, choice(["none", "exactly one", "infinitely many", "exactly three"], 0),
      "Add the three equations.", [S`Adding: \((k+2)(x+y+z)=3\). With \(k=-2\) the left side vanishes: 0 = 3. Inconsistent.`], "none"),
    q("hard", S`Solve \(x_1+2x_2-x_3+x_4=3\), \(2x_1+5x_2+x_3+3x_4=9\), \(x_1+3x_2+2x_3+3x_4=7\) by Gauss–Jordan. Enter a direction vector of the solution line.`, dir(...V24b.dirs[0]),
      "One free variable.", V24b.steps.slice(0, -1), S`\(${`(${V24b.dirs[0].map((x) => x + 0).join(",")})`}\)`),
  ],
};

// ---------- 2.5 ----------
const P25 = [[1, 1, 1, 1], [1, 2, 4, 3], [2, 3, 5, 6]];
export const H25 = { qs: [
  q("hard", S`For which \(k\) does \(x_1+x_2+x_3=1\), \(x_1+2x_2+kx_3=3\), \(2x_1+3x_2+4x_3=k\) have no solution?`, num(3),
    "Reduce and look at the last row.", [S`\(R_2-R_1\): \((0,1,k-1\mid2)\); \(R_3-2R_1\): \((0,1,2\mid k-2)\); \(R_3-R_2\): \((0,0,3-k\mid k-4)\).`, S`\(k=3\): the last row reads 0 = −1, no solution. Otherwise exactly one (never infinitely many).`], S`\(3\)`),
  q("hard", S`Same system with \(k=4\). Find \(x_1\).`, num(-1),
    "Last row (0, 0, −1 | 0).", red(P25), S`\(-1\)`),
  q("hard", S`For \(A=${M([[1, 2, 1], [2, 4, 3], [3, 6, 4]])}\) and \(\vec b=(1,3,h)\), find \(h\) so that \(A\vec x=\vec b\) is consistent.`, num(4),
    "Reduce [A | b].", [S`\(R_2-2R_1=(0,0,1\mid1)\), \(R_3-3R_1=(0,0,1\mid h-3)\), \(R_3-R_2=(0,0,0\mid h-4)\).`, S`Consistent exactly when \(h=4\); then \(\operatorname{rank}A=\operatorname{rank}[A\mid\vec b]=2<3\): infinitely many solutions.`], S`\(4\)`),
] };

// ---------- 2.6 ----------
const S26 = [[1, 0, 2, 0, -1, 1, 4], [1, 1, 1, 0, 1, 1, 1], [2, 1, 3, 1, 1, 0, 6], [0, 1, -1, 1, 3, -2, -2]], V26 = vecForm(S26, { names: ["r", "s", "t"] });
const x26 = V26.p.map((p, k) => p + V26.dirs.reduce((s, d) => s + d[k], 0));
export const H26 = {
  item: ["Four equations, six unknowns: the structure of the solution set", S`Solve \(A\vec x=\vec b\) for \[${sys(S26, ["x_1", "x_2", "x_3", "x_4", "x_5", "x_6"])}\] Write the solution as \(\vec x=\vec p+\vec x_h\), give the general solution of \(A\vec x=\vec 0\) and its dimension, and check both parts with products.`,
    V26.steps, S`\(\vec p=(4,-3,0,1,0,0)\); \(\vec x_h=r(-2,1,1,0,0,0)+s(1,-2,0,-1,1,0)+t(-1,0,0,2,0,1)\); dimension 3`],
  qs: [
    q("hard", S`For the first challenge, find \(x_4\) of the solution with \(r=s=t=1\).`, num(x26[3]),
      "Add p and the three directions.", [S`\(\vec x=(4,-3,0,1,0,0)+(-2,1,1,0,0,0)+(1,-2,0,-1,1,0)+(-1,0,0,2,0,1)=(${x26.join(",")})\).`], S`\(${x26[3]}\)`),
    q("hard", S`\(A\) is \(3\times4\) of rank 3, and \(A\vec x=\vec b\) has the solutions \((2,1,0,3)\) and \((0,2,1,1)\). Find \(x_1\) of the solution with \(x_3=2\).`, num(-2),
      "Nullity 1: all solutions lie on one line.", [S`\(\dim\) of the homogeneous solutions \(=4-3=1\), and \((0,2,1,1)-(2,1,0,3)=(-2,1,1,-2)\) is one of them.`, S`\(\vec x=(2,1,0,3)+t(-2,1,1,-2)\); \(x_3=t=2\): \(\vec x=(-2,3,2,-1)\).`], S`\(-2\)`),
    q("hard", S`For which \(k\) does \(x_1+2x_2+x_3=0\), \(2x_1+kx_2+3x_3=0\), \(x_1+(k-2)x_2+3x_3=0\) have nontrivial solutions?`, num(4),
      "Reduce and look for a column without a pivot.", [S`\(R_2-2R_1=(0,k-4,1)\), \(R_3-R_1=(0,k-4,2)\), \(R_3-R_2=(0,0,1)\).`, S`Columns 1 and 3 always have pivots; column 2 has one unless \(k-4=0\). For \(k=4\), \(x_2\) is free: nontrivial solutions.`], S`\(4\)`),
  ],
};

// ---------- 2.7 ----------
const Q27 = [[1, -1, 1, 6], [1, 1, 1, 2], [1, 3, 9, 10]];
const N27 = [[60, 40, 20, 260], [30, 40, 20, 200], [10, 20, 60, 140]];
export const H27 = { qs: [
  q("hard", S`Find the parabola \(y=a+bx+cx^2\) through \((-1,6)\), \((1,2)\), \((3,10)\), and give its value at \(x=2\). (Decimal.)`, num(4.5, 0.001),
    "Three equations in a, b, c.", [...red(Q27, "Rows \\((1,x_i,x_i^2\\mid y_i)\\)"), S`\(y=2.5-2x+1.5x^2\); at \(x=2\): \(2.5-4+6=4.5\).`], S`\(4.5\)`),
  q("hard", S`Balance \(x_1\,\mathrm{C_3H_8}+x_2\,\mathrm{O_2}\to x_3\,\mathrm{CO_2}+x_4\,\mathrm{H_2O}\) with the smallest whole numbers. Find \(x_2\).`, num(5),
    "C, H, O give a homogeneous system with one free variable.", [S`C: \(3x_1=x_3\); H: \(8x_1=2x_4\); O: \(2x_2=2x_3+x_4\).`, S`\(x_1=t\): \(x_3=3t\), \(x_4=4t\), \(x_2=\tfrac{6t+4t}2=5t\). Smallest: \(t=1\): \((1,5,3,4)\).`], S`\(5\)`),
  q("hard", S`Three alloys contain (copper, zinc, tin) in the percentages \((60,30,10)\), \((40,40,20)\), \((20,20,60)\). Melting them together must give exactly 2.6 kg copper, 2.0 kg zinc and 1.4 kg tin. How many kg of the second alloy are used?`, num(3),
    "Work in hundredths of a kg so the matrix has whole numbers.", [...red(N27, "kg of each alloy \(a,b,c\), equations ×100"), S`\((a,b,c)=(2,3,1)\). Check tin: \(0.2+0.6+0.6=1.4\) ✓.`], S`\(3\)`),
] };
