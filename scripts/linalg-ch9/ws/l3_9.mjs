// LINALG1 chapter 9 worksheets — exam-level Level 3 problems (2026-12 upgrade). Each has a figure, an answer for
// the key and `sol`: the full worked solution in matrix form, printed in the "Level 3 — Full Solutions" section.
// Gram–Schmidt, projections, normal equations and line fits come from ../xk9.mjs (computed from the data shown).
// The data here appear nowhere else in the course.
import { svgT } from "./figT.mjs";
import { matPic } from "./fig3.mjs";
import { projPlane } from "./fig9.mjs";
import { steps, autoPlan } from "../bank/la.mjs";
import { M, C, ft, gsSteps, projSteps, normalSteps, lineSteps, matlabLine, sqrtTxt } from "../xk9.mjs";

const S = String.raw;
const P = (svg, w = 1.8) => svgT(svg, w);
const red = (rows, intro, cols = rows[0].length) => steps(rows, autoPlan(rows, { cols }), { bar: false, intro }).steps;
const aug = (rows, intro) => steps(rows, autoPlan(rows, { cols: rows[0].length - 1 }), { intro }).steps;
const lab = (pre, arr) => arr.map((s, i) => (i ? s : pre + s));
const L3 = (q, ans, sol, fig) => ({ level: 3, space: 7, q, ans, sol, fig });
const r4 = (x) => +x.toFixed(4);
const tr = (A) => A[0].map((_, j) => A.map((r) => r[j]));
const dot = (a, b) => a.reduce((s, x, i) => s + x * b[i], 0);
/** MATLAB lines as typewriter text for LaTeX */
const texCode = (lines) => S`\par{\ttfamily\small ${lines.map((l) => l.replace(/\s+/g, " ").replace(/\\/g, "\\textbackslash{}").replace(/%/g, "\\%").replace(/'/g, "\\textquotesingle{}")).join("\\newline ")}}\par`;
/** residual e = b − A x̂ for rational x̂ with common denominator den */
function resid(A, b, x, den) {
  const xd = x.map((t) => Math.round(t * den)), e = b.map((t, i) => t * den - dot(A[i], xd));
  const g = (v) => (den === 1 ? C(...v) : S`\tfrac1{${den}}${C(...v)}`);
  return { e, txt: S`\(\vec e=\vec b-A\hat x=${g(e)}\), and \(A^T\vec e=${g(tr(A).map((c) => dot(c, e)))}\) ✓ (perpendicular to \(\operatorname{Col}A\)); \(\|\vec e\|^2=\tfrac{${dot(e, e)}}{${den * den}}\).` };
}

// ---------- 9.1 ----------
const A1 = [[1, 3, 0, 2, 1], [2, 6, 1, 5, 4], [1, 3, 2, 4, 5]];
const W1 = [[1, 1, 0, 2], [1, 0, 1, 1], [2, 1, 1, 3]];
// ---------- 9.3 ----------
const U3 = [[1, 0, 1, 1], [1, 1, 0, -1]], y3 = [2, 1, 3, 4], p3 = projSteps(U3, y3);
const g3 = gsSteps([[2, 2, 1, 1], [0, 1, 3, 0]], { normalise: false }), y3b = [1, 3, 4, 0], p3b = projSteps(g3.ws, y3b);
// ---------- 9.4 ----------
const A4 = [[1, 1, 0], [1, 0, 1], [0, 1, 1], [1, 1, 1]], b4 = [1, 2, 3, 1], n4 = normalSteps(A4, b4), e4 = resid(A4, b4, n4.x, 7);
// ---------- 9.5 ----------
const g5 = gsSteps([[1, 1, 0, 2], [3, -1, 2, 2], [-1, 1, -1, 1]]);
const g5d = gsSteps([[1, 1, 1, 0], [1, 0, 1, 1], [2, 1, 2, 1], [0, 1, 0, 1]]);
const g5n = gsSteps([[2, -1, 1, 0], [1, -1, 0, 1]]);
// ---------- 9.7 ----------
const D7 = [[0, 100.1], [1, 96.8], [2, 93.4], [3, 90.2], [4, 86.9]], L7 = lineSteps(D7);
const X7 = [[1, 0, 0], [1, 1, 1], [1, 2, 4], [1, 3, 9], [1, 4, 16]], y7 = [5, 1, 3, 3, 7], n7 = normalSteps(X7, y7);
const X7p = [[1, 0, 0], [1, 1, 0], [1, 0, 1], [1, 1, 1], [1, 2, 1]], z7 = [1, 3, 2, 5, 6], n7p = normalSteps(X7p, z7), e7p = resid(X7p, z7, n7p.x, 3);
function simp(n, d) { const g = (a, b) => (b ? g(b, a % b) : Math.abs(a)); const k = g(n, d); return { n: n / k, d: d / k }; }
const vtx = (x) => x.map((t) => ft(simp(Math.round(t * 840), 840))).join(",");

export const L3P = {
  "9.1": [
    L3(S`Let \(A=${M(A1)}\).
(a) Row reduce \(A\) to reduced echelon form and state its rank.
(b) Give a basis of \(\operatorname{Row}A\) and of \(\operatorname{Nul}A\), and check that every row-space basis vector is orthogonal to every null-space basis vector.
(c) Give a basis of \(\operatorname{Col}A\) and of \(\operatorname{Nul}A^T\). Check both dimension counts.`,
      S`rank 2; \(\dim\operatorname{Nul}A=3\); \(\operatorname{Col}A\): \((1,2,1),(0,1,2)\); \(\operatorname{Nul}A^T\): \((3,-2,1)\) (bases in full solution)`,
      [...lab("(a) ", red(A1, "Row reduce \\(A\\)")),
        S`Two pivots (columns 1 and 3): \(\operatorname{rank}A=2\).`,
        S`(b) \(\operatorname{Row}A\) has basis the nonzero rows \((1,3,0,2,1)\), \((0,0,1,1,2)\). Free \(x_2=s\), \(x_4=t\), \(x_5=u\): \(x_1=-3s-2t-u\), \(x_3=-t-2u\), so \(\operatorname{Nul}A\) has basis \((-3,1,0,0,0)\), \((-2,0,-1,1,0)\), \((-1,0,-2,0,1)\).`,
        S`Check all six dot products at once: \[${M([[1, 3, 0, 2, 1], [0, 0, 1, 1, 2]])}${M([[-3, -2, -1], [1, 0, 0], [0, -1, -2], [0, 1, 0], [0, 0, 1]])}=${M([[0, 0, 0], [0, 0, 0]])}.\]`,
        S`(c) The pivot columns of \(A\) itself: \(\operatorname{Col}A\) has basis \((1,2,1)\), \((0,1,2)\).`,
        ...red(tr(A1), "\\(\\operatorname{Nul}A^T\\): row reduce \\(A^T\\)"),
        S`\(y_1=3y_3\), \(y_2=-2y_3\): \(\operatorname{Nul}A^T=\operatorname{span}\{(3,-2,1)\}\). Check: \((3,-2,1)\cdot(1,2,1)=3-4+1=0\), \((3,-2,1)\cdot(0,1,2)=-2+2=0\).`,
        S`Counts: \(\dim\operatorname{Row}A+\dim\operatorname{Nul}A=2+3=5\) (columns), \(\dim\operatorname{Col}A+\dim\operatorname{Nul}A^T=2+1=3\) (rows).`],
      P(matPic(A1, { label: "A (3 × 5)" }), 2.4)),
    L3(S`A linear map \(f:\mathbb R^7\to\mathbb R^5\), \(f(\vec x)=A\vec x\), has \(\dim\operatorname{Nul}A=3\).
(a) What size is \(A\)?
(b) Find \(\operatorname{rank}A\), \(\dim\operatorname{Row}A\), \(\dim\operatorname{Col}A\) and \(\dim\operatorname{Nul}A^T\).
(c) Is \(f\) one-to-one? Is it onto? Justify each answer with a dimension.
(d) Find \(\dim(\operatorname{Row}A)^\perp\) in \(\mathbb R^7\) and \(\dim(\operatorname{Col}A)^\perp\) in \(\mathbb R^5\).`,
      S`(a) \(5\times7\); (b) 4, 4, 4, 1; (c) neither; (d) 3 and 1`,
      [S`(a) Inputs in \(\mathbb R^7\) (7 columns), outputs in \(\mathbb R^5\) (5 rows): \(A\) is \(5\times7\).`,
        S`(b) Rank–nullity: \(\operatorname{rank}A=7-\dim\operatorname{Nul}A=7-3=4\). \(\dim\operatorname{Row}A=\dim\operatorname{Col}A=\operatorname{rank}A=4\).`,
        S`\(A^T\) is \(7\times5\) with rank 4: \(\dim\operatorname{Nul}A^T=5-4=1\).`,
        S`(c) Not one-to-one: \(\dim\operatorname{Nul}A=3\ne0\). Not onto: \(\dim\operatorname{Col}A=4<5\).`,
        S`(d) \((\operatorname{Row}A)^\perp=\operatorname{Nul}A\): dimension \(3=7-4\). \((\operatorname{Col}A)^\perp=\operatorname{Nul}A^T\): dimension \(1=5-4\).`],
      P(matPic([["ℝ⁷ → ℝ⁵"], ["dim Nul A = 3"]], { label: "f(x) = Ax" }), 2.2)),
    L3(S`Let \(W=\operatorname{span}\{(1,1,0,2),\ (1,0,1,1),\ (2,1,1,3)\}\) in \(\mathbb R^4\).
(a) Find \(\dim W\).
(b) Find a basis of \(W^\perp\) by solving a homogeneous system.
(c) Check your basis against every spanning vector of \(W\), and check \(\dim W+\dim W^\perp=4\).`,
      S`(a) 2; (b) \((-1,1,1,0)\), \((-1,-1,0,1)\)`,
      [...lab("(a) ", red(W1, "\\(W^\\perp=\\operatorname{Nul}\\) of the matrix whose rows span \\(W\\); row reduce")),
        S`Two nonzero rows: \(\dim W=2\) (the third vector is the sum of the first two).`,
        S`(b) Free \(x_3=s\), \(x_4=t\): \(x_1=-s-t\), \(x_2=s-t\). Basis \((-1,1,1,0)\), \((-1,-1,0,1)\).`,
        S`(c) \[${M(W1)}${M([[-1, -1], [1, -1], [1, 0], [0, 1]])}=${M([[0, 0], [0, 0], [0, 0]])}.\] \(\dim W+\dim W^\perp=2+2=4\) ✓.`],
      P(matPic(W1, { label: "rows span W" }), 2.2)),
  ],

  "9.3": [
    L3(S`Let \(\vec u_1=(1,0,1,1)\), \(\vec u_2=(1,1,0,-1)\), \(W=\operatorname{span}\{\vec u_1,\vec u_2\}\) and \(\vec y=(2,1,3,4)\).
(a) Show that \(\{\vec u_1,\vec u_2\}\) is an orthogonal set.
(b) Find \(\hat y=\operatorname{proj}_W\vec y\).
(c) Write \(\vec y=\hat y+\vec z\) with \(\vec z\in W^\perp\), and find the distance from \(\vec y\) to \(W\).`,
      S`\(\hat y=(\tfrac83,-\tfrac13,3,\tfrac{10}3)\); distance \(\sqrt{8/3}\approx${r4(p3.dist)}\)`,
      [S`(a) \(\vec u_1\cdot\vec u_2=1+0+0-1=0\).`, ...lab("(b) ", p3.steps.slice(0, 2)), ...lab("(c) ", p3.steps.slice(2))],
      projPlane([2, 0, 0], [0, 2, 0], [2, 1, 3], [2, 1, 0], { w: 1.8 })),
    L3(S`Let \(W=\operatorname{span}\{(2,2,1,1),\ (0,1,3,0)\}\) and \(\vec y=(1,3,4,0)\).
(a) The spanning vectors are not orthogonal. Use Gram–Schmidt to find an orthogonal basis of \(W\).
(b) Find \(\operatorname{proj}_W\vec y\).
(c) Find the distance from \(\vec y\) to \(W\) and check that \(\vec y-\hat y\) is orthogonal to both original spanning vectors.`,
      S`(a) \((2,2,1,1)\), \((-2,0,5,-1)\); (b) \((1.2,2.4,4.2,0.6)\); (c) \(\sqrt{0.8}\approx${r4(p3b.dist)}\)`,
      [...lab("(a) ", g3.steps), ...lab("(b) ", p3b.steps.slice(0, 2)), ...lab("(c) ", p3b.steps.slice(2)),
        S`Against the originals: \((-0.2,0.6,-0.2,-0.6)\cdot(2,2,1,1)=-0.4+1.2-0.2-0.6=0\), \((-0.2,0.6,-0.2,-0.6)\cdot(0,1,3,0)=0.6-0.6=0\) ✓.`],
      P(matPic([[2, 0], [2, 1], [1, 3], [1, 0]], { label: "spanning vectors" }), 1.6)),
    L3(S`\(W\) is the hyperplane \(x_1+x_2+x_3+x_4=0\) in \(\mathbb R^4\), and \(\vec y=(5,1,2,4)\).
(a) Find a basis of \(W^\perp\).
(b) Find \(\operatorname{proj}_{W^\perp}\vec y\), then use it to find \(\operatorname{proj}_W\vec y\) without a basis of \(W\).
(c) Find the distance from \(\vec y\) to \(W\) and check that your \(\hat y\) lies in \(W\).`,
      S`(a) \((1,1,1,1)\); (b) \((3,3,3,3)\), \(\hat y=(2,-2,-1,1)\); (c) 6`,
      [S`(a) \(W=\operatorname{Nul}${M([[1, 1, 1, 1]])}\), so \(W^\perp=\operatorname{Row}=\operatorname{span}\{\vec n\}\), \(\vec n=(1,1,1,1)\).`,
        S`(b) \(\operatorname{proj}_{W^\perp}\vec y=\dfrac{\vec y\cdot\vec n}{\vec n\cdot\vec n}\vec n=\dfrac{5+1+2+4}{4}\vec n=3${C(1, 1, 1, 1)}=${C(3, 3, 3, 3)}\).`,
        S`\(\vec y=\hat y+\vec z\) with \(\vec z=\operatorname{proj}_{W^\perp}\vec y\): \(\hat y=${C(5, 1, 2, 4)}-${C(3, 3, 3, 3)}=${C(2, -2, -1, 1)}\).`,
        S`(c) Distance \(=\|\vec z\|=\sqrt{9+9+9+9}=6\). Check: \(2-2-1+1=0\), so \(\hat y\in W\) ✓.`],
      P(matPic([[5, 3, 2], [1, 3, -2], [2, 3, -1], [4, 3, 1]], { label: "y = z + ŷ" }), 1.8)),
  ],

  "9.4": [
    L3(S`Let \(A=${M([[1, 0], [1, 1], [1, 2]])}\).
(a) Find \(A^TA\) and \((A^TA)^{-1}\).
(b) Find the projection matrix \(P=A(A^TA)^{-1}A^T\) onto \(\operatorname{Col}A\), and check \(P^T=P\) and \(\operatorname{tr}P=2\).
(c) Project \(\vec y=(6,0,0)\) and check that \(\vec y-P\vec y\) is orthogonal to both columns of \(A\).`,
      S`\(P=\tfrac16${M([[5, 2, -1], [2, 2, 2], [-1, 2, 5]])}\); \(P\vec y=(5,2,-1)\)`,
      [S`(a) \(A^TA=${M([[1, 1, 1], [0, 1, 2]])}${M([[1, 0], [1, 1], [1, 2]])}=${M([[3, 3], [3, 5]])}\), \(\det=15-9=6\), \((A^TA)^{-1}=\tfrac16${M([[5, -3], [-3, 3]])}\).`,
        S`(b) \(A(A^TA)^{-1}=\tfrac16${M([[1, 0], [1, 1], [1, 2]])}${M([[5, -3], [-3, 3]])}=\tfrac16${M([[5, -3], [2, 0], [-1, 3]])}\).`,
        S`\[P=\tfrac16${M([[5, -3], [2, 0], [-1, 3]])}${M([[1, 1, 1], [0, 1, 2]])}=\tfrac16${M([[5, 2, -1], [2, 2, 2], [-1, 2, 5]])}.\]`,
        S`Symmetric by inspection; \(\operatorname{tr}P=\tfrac{5+2+5}6=2=\operatorname{rank}A\) ✓.`,
        S`(c) \(P\vec y=\tfrac16${M([[5, 2, -1], [2, 2, 2], [-1, 2, 5]])}${C(6, 0, 0)}=${C(5, 2, -1)}\); \(\vec y-P\vec y=(1,-2,1)\): \((1,-2,1)\cdot(1,1,1)=0\), \((1,-2,1)\cdot(0,1,2)=-2+2=0\) ✓.`],
      P(matPic([[5, 2, -1], [2, 2, 2], [-1, 2, 5]], { label: "6P" }), 1.8)),
    L3(S`Let \(A=${M(A4)}\) and \(\vec b=${C(...b4)}\).
(a) Show that \(A\vec x=\vec b\) is inconsistent.
(b) Find the least-squares solution \(\hat x\) from the normal equations.
(c) Find the error vector \(\vec e=\vec b-A\hat x\), check \(A^T\vec e=\vec 0\), and give the least-squares error \(\|\vec e\|\).`,
      S`\(\hat x=(${vtx(n4.x)})\); \(\|\vec e\|=\sqrt{${dot(e4.e, e4.e)}}/7\approx${r4(Math.sqrt(dot(e4.e, e4.e)) / 7)}\)`,
      [...lab("(a) ", aug(A4.map((r, i) => [...r, b4[i]]), "Row reduce \\([A\\mid\\vec b]\\)")),
        S`The last row reads \(0=\text{nonzero}\): no exact solution.`,
        ...lab("(b) ", n4.steps),
        S`\(\hat x=(${vtx(n4.x)})\).`,
        S`(c) ${e4.txt} \(\|\vec e\|\approx${r4(Math.sqrt(dot(e4.e, e4.e)) / 7)}\).`],
      P(matPic(A4, { label: "A (4 × 3)" }), 1.8)),
    L3(S`\(W\) is the plane \(x_1+2x_2-2x_3=0\) in \(\mathbb R^3\).
(a) Using the normal vector, find the projection matrix \(P\) onto \(W\).
(b) Find \(P\vec y\) for \(\vec y=(9,0,9)\) and check that it lies in \(W\).
(c) Check (b) a second way: with the basis \((2,-1,0)\), \((2,0,1)\) of \(W\), solve the normal equations.`,
      S`\(P=\tfrac19${M([[8, -2, 2], [-2, 5, 4], [2, 4, 5]])}\); \(P\vec y=(10,2,7)\)`,
      [S`(a) \(\vec n=(1,2,-2)\), \(\vec n^T\vec n=9\): \(P=I-\tfrac19\vec n\vec n^T=I-\tfrac19${M([[1, 2, -2], [2, 4, -4], [-2, -4, 4]])}=\tfrac19${M([[8, -2, 2], [-2, 5, 4], [2, 4, 5]])}\).`,
        S`(b) \(P\vec y=\tfrac19${M([[8, -2, 2], [-2, 5, 4], [2, 4, 5]])}${C(9, 0, 9)}=\tfrac19${C(90, 18, 63)}=${C(10, 2, 7)}\). In \(W\): \(10+4-14=0\) ✓. And \(\vec y-P\vec y=(-1,-2,2)=-\vec n\) ✓.`,
        S`(c) \(B=${M([[2, 2], [-1, 0], [0, 1]])}\): \(B^TB=${M([[5, 4], [4, 5]])}\), \(B^T\vec y=${C(18, 27)}\).`,
        ...aug([[5, 4, 18], [4, 5, 27]], "Solve"),
        S`\(B${C(-2, 7)}=-2${C(2, -1, 0)}+7${C(2, 0, 1)}=${C(10, 2, 7)}\) ✓ — the same projection.`],
      projPlane([2, -1, 0], [2, 0, 1], [9, 0, 9], [10, 2, 7], { w: 1.8, names: ["y", "Py"] })),
  ],

  "9.5": [
    L3(S`Let \(\vec v_1=(1,1,0,2)\), \(\vec v_2=(3,-1,2,2)\), \(\vec v_3=(-1,1,-1,1)\).
(a) Apply Gram–Schmidt to get an orthogonal basis of \(W=\operatorname{span}\{\vec v_1,\vec v_2,\vec v_3\}\).
(b) Normalise to an orthonormal basis.
(c) Form \(Q\) with these columns and state \(Q^TQ\).`,
      S`\((1,1,0,2)\), \((1,-1,1,0)\), \((-1,-1,0,1)\); \(Q^TQ=I_3\)`,
      [...lab("(a) ", g5.steps.slice(0, -1)), S`(b) ${g5.steps.at(-1)}`,
        S`(c) \(Q=\left[\tfrac1{\sqrt6}${C(1, 1, 0, 2)}\ \tfrac1{\sqrt3}${C(1, -1, 1, 0)}\ \tfrac1{\sqrt3}${C(-1, -1, 0, 1)}\right]\) (\(4\times3\)); orthonormal columns give \(Q^TQ=I_3\) (but \(QQ^T\ne I_4\)).`],
      P(matPic([[1, 3, -1], [1, -1, 1], [0, 2, -1], [2, 2, 1]], { label: "v₁ v₂ v₃" }), 1.8)),
    L3(S`Apply Gram–Schmidt to \((1,1,1,0)\), \((1,0,1,1)\), \((2,1,2,1)\), \((0,1,0,1)\).
(a) Carry out every step; one input gives \(\vec 0\) — explain what that means.
(b) State \(\dim\operatorname{span}\) of the four vectors and an orthogonal basis of it.`,
      S`\((1,1,1,0)\), \((1,-2,1,3)\), \((2,1,2,1)\) adds nothing, \((-1,2,-1,2)\); dimension 3`,
      [...lab("(a) ", g5d.steps.slice(0, -1)),
        S`(b) \(\dim=${g5d.ws.length}\); orthogonal basis ${g5d.ws.map((w) => S`\((${w.join(",")})\)`).join(", ")}.`],
      P(matPic([[1, 1, 2, 0], [1, 0, 1, 1], [1, 1, 2, 0], [0, 1, 1, 1]], { label: "inputs as columns" }), 2)),
    L3(S`Let \(A=${M([[1, 1, -1, 0], [0, 1, 1, 1]])}\).
(a) Find a basis of \(\operatorname{Nul}A\).
(b) Turn it into an orthonormal basis of \(\operatorname{Nul}A\).
(c) Check that your vectors are still in \(\operatorname{Nul}A\).`,
      S`\(\tfrac1{\sqrt6}(2,-1,1,0)\), \(\tfrac1{\sqrt6}(0,-1,-1,2)\)`,
      [...lab("(a) ", red([[1, 1, -1, 0], [0, 1, 1, 1]], "Row reduce")),
        S`Free \(x_3=s\), \(x_4=t\): \(x_1=2s+t\), \(x_2=-s-t\): \(\vec v_1=(2,-1,1,0)\), \(\vec v_2=(1,-1,0,1)\).`,
        ...lab("(b) ", g5n.steps),
        S`(c) \[${M([[1, 1, -1, 0], [0, 1, 1, 1]])}${M([[2, 0], [-1, -1], [1, -1], [0, 2]])}=${M([[0, 0], [0, 0]])}\ ✓\]`],
      P(matPic([[1, 1, -1, 0], [0, 1, 1, 1]], { label: "A" }), 1.8)),
  ],

  "9.7": [
    L3(S`Water boils at a lower temperature at altitude. Measured boiling points: altitude \(x\) (km) \(0,1,2,3,4\); temperature \(y\) (°C) \(100.1,\ 96.8,\ 93.4,\ 90.2,\ 86.9\).
(a) Find the least-squares line \(y=\beta_0+\beta_1x\) by solving the normal equations.
(b) Interpret \(\beta_1\), and estimate the altitude at which water boils at \(80\)°C.
(c) Write MATLAB (or Octave) code that computes \(\beta_0,\beta_1\).`,
      S`\(y\approx${r4(L7.b0)}${r4(L7.b1)}x\); about \(${r4((L7.b0 - 80) / -L7.b1)}\) km`,
      [...lab("(a) ", L7.steps),
        S`(b) \(\beta_1\approx${r4(L7.b1)}\): each extra km lowers the boiling point by about \(${r4(-L7.b1)}\)°C. \(80=${r4(L7.b0)}${r4(L7.b1)}x\Rightarrow x=\tfrac{${r4(L7.b0 - 80)}}{${r4(-L7.b1)}}\approx${r4((L7.b0 - 80) / -L7.b1)}\) km (an extrapolation past the data).`,
        S`(c) ${texCode(matlabLine(D7))}`],
      P(matPic([["x (km)", 0, 1, 2, 3, 4], ["y (°C)", 100.1, 96.8, 93.4, 90.2, 86.9]], { label: "data" }), 2.6)),
    L3(S`Fit a parabola \(y=\beta_0+\beta_1x+\beta_2x^2\) to the points \((0,5)\), \((1,1)\), \((2,3)\), \((3,3)\), \((4,7)\).
(a) Write the design matrix \(X\) and the normal equations.
(b) Solve them.
(c) Find the residuals and the sum of squared errors.`,
      S`\(y=4.6-3.4x+x^2\); SSE \(=3.2\)`,
      [S`(a) \(X=${M(X7)}\), \(\vec y=${C(...y7)}\).`, ...lab("(b) ", n7.steps),
        S`\(\vec\beta=(${vtx(n7.x)})\): \(y=4.6-3.4x+x^2\).`,
        S`(c) Predictions \(X\vec\beta=(4.6,\ 2.2,\ 1.8,\ 3.4,\ 7)\); residuals \(\vec e=\vec y-X\vec\beta=(0.4,\ -1.2,\ 1.2,\ -0.4,\ 0)\); SSE \(=0.16+1.44+1.44+0.16+0=3.2\). Check \(X^T\vec e=(0.4-1.2+1.2-0.4,\ -1.2+2.4-1.2,\ -1.2+4.8-3.6)=\vec 0\) ✓.`],
      P(matPic(X7, { label: "X: 1, x, x²" }), 1.6)),
    L3(S`A quantity \(z\) depends on two inputs. Fit the plane \(z=a+bx+cy\) to the data \((x,y,z)\): \((0,0,1)\), \((1,0,3)\), \((0,1,2)\), \((1,1,5)\), \((2,1,6)\).
(a) Write the design matrix and the normal equations.
(b) Solve for \(a,b,c\).
(c) Check that the error vector is perpendicular to every column of the design matrix.`,
      S`\((a,b,c)=(${vtx(n7p.x)})\)`,
      [S`(a) \(X=${M(X7p)}\), \(\vec z=${C(...z7)}\).`, ...lab("(b) ", n7p.steps),
        S`\((a,b,c)=(${vtx(n7p.x)})\).`, S`(c) ${e7p.txt}`],
      P(matPic(X7p, { label: "X: 1, x, y" }), 1.6)),
  ],
};
