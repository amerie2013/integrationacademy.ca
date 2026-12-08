// LINALG1 chapter 9 — exam-level Hard level for the lessons (2026-12 upgrade): 3 chained hard practice questions per
// lesson, new first worked challenges for 9.5 (Gram–Schmidt on three vectors in ℝ⁴) and 9.7 (a 5-point fit with
// decimal data, interpretation and MATLAB code), and a "Computing it: MATLAB / Octave" section for 9.7.
// Numbers come from xk9.mjs, computed from the data shown.
import { q, num, choice, section } from "./lib.mjs";
import { M, C, gsSteps, projSteps, normalSteps, lineSteps, matlabLine, sqrtTxt } from "./xk9.mjs";

const S = String.raw;
const r4 = (x) => +x.toFixed(4);
const pre = (lines) => `<pre style="background:#0f172a;color:#e2e8f0;border-radius:8px;padding:10px 14px;font-size:13.5px;overflow-x:auto;">${lines.join("\n")}</pre>`;

// ---------- 9.1 ----------
export const H91 = { qs: [
  q("hard", S`A linear map \(f:\mathbb R^9\to\mathbb R^6\) has matrix \(A\) with \(\dim\operatorname{Nul}A=4\). Find \(\dim\operatorname{Nul}(A^T)\).`, num(1),
    "A is 6 × 9; find the rank first.", [S`\(A\) is \(6\times9\). Rank–nullity: \(\operatorname{rank}A=9-4=5\).`, S`\(A^T\) is \(9\times6\) with the same rank: \(\dim\operatorname{Nul}A^T=6-5=1\).`], S`\(1\)`),
  q("hard", S`\(W=\operatorname{span}\{(1,2,0,1),(0,1,1,-1),(1,3,1,0)\}\subseteq\mathbb R^4\). Find \(\dim W^\perp\).`, num(2),
    "Are the three spanning vectors independent?", [S`\((1,3,1,0)=(1,2,0,1)+(0,1,1,-1)\), so \(\dim W=2\).`, S`\(\dim W^\perp=4-2=2\).`], S`\(2\)`),
  q("hard", S`For which \(k\) is \((1,k,1,-1)\) in \(W^\perp\), where \(W=\operatorname{span}\{(1,1,1,1),(2,0,1,3)\}\)?`, num(-1),
    "Dot with both spanning vectors.", [S`\((1,k,1,-1)\cdot(2,0,1,3)=2+0+1-3=0\) for every \(k\).`, S`\((1,k,1,-1)\cdot(1,1,1,1)=1+k+1-1=0\Rightarrow k=-1\).`], S`\(-1\)`),
] };

// ---------- 9.2 ----------
export const H92 = { qs: [
  q("hard", S`Complete \(\tfrac19(1,4,8)\) and \(\tfrac19(4,7,-4)\) to an orthogonal \(3\times3\) matrix whose third column has a positive first entry. Find that entry. (Decimal.)`, num(0.8889, 0.001),
    "The third column is perpendicular to both: use a cross product.", [S`\((1,4,8)\times(4,7,-4)=(-16-56,\ 32+4,\ 7-16)=(-72,36,-9)=-9(8,-4,1)\).`, S`Unit length: \(\tfrac19(8,-4,1)\) (norm \(\sqrt{64+16+1}=9\)). First entry \(\tfrac89\approx0.8889\).`], S`\(0.8889\)`),
  q("hard", S`\(Q=I-2\vec u\vec u^T\) with \(\vec u=\tfrac15(1,2,2,4)\). Find \(q_{44}\). (Decimal.)`, num(-0.28, 0.001),
    "q₄₄ = 1 − 2u₄².", [S`\(\|\vec u\|^2=\tfrac{1+4+4+16}{25}=1\) ✓. \(q_{44}=1-2\cdot\tfrac{16}{25}=1-1.28=-0.28\).`], S`\(-0.28\)`),
  q("hard", S`An orthogonal \(3\times3\) matrix \(Q\) with \(\det Q=1\) has first column \((0.6,0,0.8)\) and second column \((0,1,0)\). Find the first entry of its third column. (Decimal.)`, num(-0.8, 0.001),
    "For det Q = 1 the third column is q₁ × q₂.", [S`\(\vec q_1\times\vec q_2=(0\cdot0-0.8\cdot1,\ 0.8\cdot0-0.6\cdot0,\ 0.6\cdot1-0\cdot0)=(-0.8,0,0.6)\).`], S`\(-0.8\)`),
] };

// ---------- 9.3 ----------
const p93 = projSteps([[2, 1, 0, 1], [1, -1, 1, -1]], [3, 1, 4, 2]);
const g93 = gsSteps([[1, 1, 0, 0], [1, 0, 1, 0]], { normalise: false }), p93b = projSteps(g93.ws, [2, 0, 0, 2]);
export const H93 = { qs: [
  q("hard", S`\(W=\operatorname{span}\{(2,1,0,1),(1,-1,1,-1)\}\) and \(\vec y=(3,1,4,2)\). Find the second entry of \(\hat y=\operatorname{proj}_W\vec y\). (Decimal.)`, num(r4(p93.p[1]), 0.001),
    "The spanning vectors are orthogonal: project onto each and add.", [S`\((2,1,0,1)\cdot(1,-1,1,-1)=2-1+0-1=0\).`, ...p93.steps.slice(0, 2)], S`\(${r4(p93.p[1])}\)`),
  q("hard", S`Same \(W\) and \(\vec y\): find the distance from \(\vec y\) to \(W\). (4 decimals)`, num(r4(p93.dist), 0.001),
    "Distance = |y − ŷ|.", [p93.steps[2]], S`\(${r4(p93.dist)}\)`),
  q("hard", S`\(W=\operatorname{span}\{(1,1,0,0),(1,0,1,0)\}\) and \(\vec y=(2,0,0,2)\). Find the third entry of \(\operatorname{proj}_W\vec y\). (Decimal.)`, num(r4(p93b.p[2]), 0.001),
    "The spanning vectors are not orthogonal: Gram–Schmidt first.", [...g93.steps, ...p93b.steps.slice(0, 2)], S`\(${r4(p93b.p[2])}\)`),
] };

// ---------- 9.4 ----------
const A94 = [[1, 0], [1, 1], [0, 1], [1, 2]], b94 = [2, 1, 3, 0], n94 = normalSteps(A94, b94);
const e94 = b94.map((t, i) => t - A94[i].reduce((s, a, j) => s + a * n94.x[j], 0)), d94 = Math.sqrt(e94.reduce((s, t) => s + t * t, 0));
export const H94 = { qs: [
  q("hard", S`\(P\) is the projection matrix onto the line through \((1,2,2,4)\) in \(\mathbb R^4\). Find \(p_{24}\). (Decimal.)`, num(0.32, 0.001),
    "P = uuᵀ/(uᵀu).", [S`\(\vec u^T\vec u=1+4+4+16=25\), so \(P=\tfrac1{25}\vec u\vec u^T\) and \(p_{24}=\tfrac{2\cdot4}{25}=0.32\).`], S`\(0.32\)`),
  q("hard", S`Find the least-squares solution of \(A\vec x=\vec b\) for \(A=${M(A94)}\), \(\vec b=${C(...b94)}\). Give \(\hat x_2\). (Decimal.)`, num(r4(n94.x[1]), 0.001),
    "Normal equations, then row reduce.", n94.steps, S`\(${r4(n94.x[1])}\)`),
  q("hard", S`Same \(A\) and \(\vec b\): find the least-squares error \(\|\vec b-A\hat x\|\). (4 decimals)`, num(r4(d94), 0.001),
    "e = b − Ax̂.", [S`\(\hat x=(\tfrac23,\tfrac13)\), \(A\hat x=(\tfrac23,1,\tfrac13,\tfrac43)\), \(\vec e=(\tfrac43,0,\tfrac83,-\tfrac43)\).`, S`\(\|\vec e\|=\sqrt{\tfrac{16+0+64+16}9}=\sqrt{\tfrac{96}9}\approx${r4(d94)}\). Check \(A^T\vec e=(\tfrac43+0+0-\tfrac43,\ 0+\tfrac83-\tfrac83)=\vec 0\) ✓.`], S`\(${r4(d94)}\)`),
] };

// ---------- 9.5 ----------
const g95 = gsSteps([[1, 0, 2, 1], [1, 2, 0, 1], [2, 1, 2, 2]]);
const g95q = gsSteps([[3, -1, 1, -1], [-1, 2, 3, 2], [2, -1, 2, 1]]);
const g95d = gsSteps([[1, 1, 0, 1], [2, 1, 1, 1], [0, 1, -1, 1]]);
export const H95 = {
  item: ["An orthonormal basis of a 3-dimensional subspace of ℝ⁴", S`Find an orthonormal basis of \(W=\operatorname{span}\{\vec v_1,\vec v_2,\vec v_3\}\) with \(\vec v_1=(1,0,2,1)\), \(\vec v_2=(1,2,0,1)\), \(\vec v_3=(2,1,2,2)\).`,
    g95.steps, S`\(\tfrac1{\sqrt6}(1,0,2,1)\), \(\tfrac1{2\sqrt3}(1,3,-1,1)\), \(\tfrac12(1,-1,-1,1)\)`],
  qs: [
    q("hard", S`Apply Gram–Schmidt to \((3,-1,1,-1)\), \((-1,2,3,2)\), \((2,-1,2,1)\), rescaling each \(\vec w\) to whole numbers. Find the third entry of \(\vec w_2\).`, num(g95q.ws[1][2]),
      "w₂ = v₂ − (v₂·w₁ / w₁·w₁) w₁.", g95q.steps.slice(0, 3), S`\(${g95q.ws[1][2]}\)`),
    q("hard", S`Same vectors: the orthonormal vector \(\vec u_3\) has fourth entry \(\tfrac1{\sqrt2}\) or its negative. Give the value with \(\vec u_3\) a positive multiple of \(\vec w_3\). (Decimal.)`, num(r4(g95q.ws[2][3] / Math.sqrt(g95q.n2[2])), 0.001),
      "Finish the third step and normalise.", g95q.steps.slice(3), S`\(${r4(g95q.ws[2][3] / Math.sqrt(g95q.n2[2]))}\)`),
    q("hard", S`Gram–Schmidt is applied to \((1,1,0,1)\), \((2,1,1,1)\), \((0,1,-1,1)\). How many vectors does the resulting orthonormal basis have?`, num(g95d.ws.length),
      "Watch for a zero vector.", g95d.steps, S`\(${g95d.ws.length}\)`),
  ],
};

// ---------- 9.6 ----------
const Rq = [[2, 1, 3], [0, 1, 2], [0, 0, 4]];
export const H96 = { qs: [
  q("hard", S`\(A\) has columns \((2,1,2,1)\), \((2,-1,2,-1)\), \((2,2,0,3)\). Find \(r_{12}\) in \(A=QR\). (4 decimals)`, num(r4(6 / Math.sqrt(10)), 0.001),
    "r₁₂ = q₁ · a₂.", [S`\(\vec q_1=\tfrac1{\sqrt{10}}(2,1,2,1)\), \(r_{12}=\vec q_1\cdot\vec a_2=\tfrac{4-1+4-1}{\sqrt{10}}=\tfrac6{\sqrt{10}}\approx${r4(6 / Math.sqrt(10))}\).`], S`\(${r4(6 / Math.sqrt(10))}\)`),
  q("hard", S`Same \(A\): find \(r_{22}\). (4 decimals)`, num(r4(0.8 * Math.sqrt(10)), 0.001),
    "r₂₂ = |w₂|.", [S`\(\vec w_2=\vec a_2-r_{12}\vec q_1=(2,-1,2,-1)-0.6(2,1,2,1)=(0.8,-1.6,0.8,-1.6)\).`, S`\(r_{22}=\|\vec w_2\|=\sqrt{0.64+2.56+0.64+2.56}=\sqrt{6.4}\approx${r4(0.8 * Math.sqrt(10))}\).`], S`\(${r4(0.8 * Math.sqrt(10))}\)`),
  q("hard", S`\(A=QR\) with \(R=${M(Rq)}\) and \(Q^T\vec b=(4,3,8)\). Find \(\hat x_1\) of the least-squares solution. (Decimal.)`, num(-0.5, 0.001),
    "Back-substitute in Rx̂ = Qᵀb.", [S`\(4\hat x_3=8\Rightarrow\hat x_3=2\); \(\hat x_2+2(2)=3\Rightarrow\hat x_2=-1\); \(2\hat x_1+(-1)+3(2)=4\Rightarrow\hat x_1=-\tfrac12\).`], S`\(-0.5\)`),
] };

// ---------- 9.7 ----------
const P97 = [[2, 9.1], [3, 8.0], [5, 6.2], [6, 5.3], [9, 2.4]], L97 = lineSteps(P97);
const Q97 = [[1, 4.0], [2, 4.6], [3, 5.5], [4, 5.9], [5, 7.0]], Lq = lineSteps(Q97);
export const H97 = {
  item: ["A data fit, its meaning, and the code", S`A shop tries five prices \(x\) (dollars) for a snack and records weekly sales \(y\) (hundreds): \((2,\ 9.1)\), \((3,\ 8.0)\), \((5,\ 6.2)\), \((6,\ 5.3)\), \((9,\ 2.4)\). (a) Find the least-squares line \(y=\beta_0+\beta_1x\). (b) At what price does the model predict no sales? (c) Write MATLAB (or Octave) code that produces the answer to (a).`,
    [...L97.steps,
      S`Check: the residuals add to 0 (first entry of \(X^T\vec e=\vec 0\)): \(\sum y-5\beta_0-\beta_1\sum x=31-5(${r4(L97.b0)})+${r4(-L97.b1)}(25)\approx0\) ✓.`,
      S`(b) \(y=0\) when \(x=-\beta_0/\beta_1\approx${r4(L97.b0)}/${r4(-L97.b1)}\approx${r4(-L97.b0 / L97.b1)}\): about 11.55 dollars — an extrapolation beyond the data, so treat it with care.`,
      S`(c) ${pre(matlabLine(P97))}`],
    S`\(y\approx${r4(L97.b0)}-${r4(-L97.b1)}x\); no sales at about ${r4(-L97.b0 / L97.b1).toFixed(2)} dollars`],
  qs: [
    q("hard", S`Fit a least-squares line to \((1,4.0)\), \((2,4.6)\), \((3,5.5)\), \((4,5.9)\), \((5,7.0)\). Find the slope. (Decimal.)`, num(r4(Lq.b1), 0.001),
      "Build XᵀX and Xᵀy from the sums.", Lq.steps.slice(1), S`\(${r4(Lq.b1)}\)`),
    q("hard", S`Same data: what value does the line predict at \(x=7\)? (Decimal.)`, num(r4(Lq.b0 + 7 * Lq.b1), 0.001),
      "β₀ + 7β₁.", [S`\(${r4(Lq.b0)}+7(${r4(Lq.b1)})=${r4(Lq.b0 + 7 * Lq.b1)}\).`], S`\(${r4(Lq.b0 + 7 * Lq.b1)}\)`),
    q("hard", S`In MATLAB, \(x\) and \(y\) are column vectors of data. Which line computes the least-squares coefficients \((\beta_0,\beta_1)\)?`,
      choice(["X = [ones(size(x)) x]; beta = inv(X'*X)*(X'*y)", "X = [x ones(size(x))]; beta = inv(X)*y", "beta = inv(x'*x)*(x'*y)", "X = [ones(size(x)) x]; beta = X'*y"], 0),
      "The design matrix needs a column of ones first; then solve the normal equations.", [S`\(X\) must be \([\mathbf 1\ \ \vec x]\) so that \(\beta_0\) comes first, and \(\vec\beta=(X^TX)^{-1}X^T\vec y\). Option 2 inverts a non-square matrix; option 3 drops the intercept; option 4 forgets \((X^TX)^{-1}\).`], S`the first`),
  ],
  matlab: section("💻 Computing it: MATLAB / Octave", S`
  <p>Exams and labs often ask for the code that would produce your answer. The same commands run in MATLAB and in the free Octave. Transpose is <code>'</code>, and <code>%</code> starts a comment.</p>
  ${pre(["x = [1 2 3 4 5]';                 % data as column vectors", "y = [2.1 2.9 4.2 4.8 6.1]';", "X = [ones(size(x)) x];           % design matrix: a column of ones, then x", "beta = inv(X'*X)*(X'*y)          % solve the normal equations", "beta = X \\ y                     % backslash gives the least-squares solution directly", "e = y - X*beta;  SSE = e'*e      % residuals and their sum of squares", "X2 = [ones(size(x)) x x.^2];     % a parabola: add the column x squared"])}
  <table style="border-collapse:collapse;margin:8px 0;font-size:14px;"><tr><th style="text-align:left;padding:3px 10px;border-bottom:1px solid #cbd5e1;">Task</th><th style="text-align:left;padding:3px 10px;border-bottom:1px solid #cbd5e1;">Command</th></tr>
  ${[["Reduced row echelon form", "rref(A)"], ["Inverse, determinant", "inv(A), det(A)"], ["Eigenvalues and eigenvectors (A = PDP⁻¹)", "[P, D] = eig(A)"], ["Basis of Nul A, orthonormal basis of Col A", "null(A), orth(A)"], ["QR factorisation (economy size)", "[Q, R] = qr(A, 0)"], ["Least-squares / solve Ax = b", "A \\ b"], ["Length, dot product", "norm(v), dot(u, v)"]].map(([a, b]) => `<tr><td style="padding:3px 10px;">${a}</td><td style="padding:3px 10px;"><code>${b}</code></td></tr>`).join("")}</table>
  <p>On paper, show the matrices you would type and the one line that solves the problem; the numbers still come from the normal equations.</p>`),
};
