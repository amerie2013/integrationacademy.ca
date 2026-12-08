// LINALG1 chapter 5 worksheets — exam-level Level 3 problems (2026-12 upgrade): consistency conditions as a subspace,
// solution spaces of wide systems, "vectors of the form …" with a dependent spanning set, pruning and extending
// spanning sets by pivot columns, dimension with a parameter, membership in Col/Row/Null, all four fundamental
// subspaces, and dimension reasoning from f: ℝⁿ → ℝᵐ. Each has a figure, an answer for the key and `sol`, the full
// worked solution. Bases, dimensions and coordinates come from ../xk5.mjs (computed and checked from the matrix
// shown); the data appear nowhere else in the course.
import { svgT } from "./figT.mjs";
import { matSvg } from "./fig2.mjs";
import { planeFig } from "./fig5.mjs";
import { am, steps, autoPlan } from "../bank/la.mjs";
import { M, vt, T, info, red, coords, mulv, comb } from "../xk5.mjs";

const S = String.raw;
const F = (svg, w = 2.6) => svgT(svg, w);
const L3 = (q, ans, sol, fig) => ({ level: 3, space: 7, q, ans, sol, fig });
const must = (ok, msg) => { if (!ok) throw new Error(`l3_5: ${msg}`); };
const pv = (I) => I.piv.map((c, i) => [i, c]);
const ml = (vs) => vs.map((u) => S`\(${vt(u)}\)`).join(", ");
const cvt =(x) => M(x.map((t) => [t]));
const row = (y) => S`\begin{bmatrix}${y.join("&")}\end{bmatrix}`;

/** the four subspaces as two right angles (row ⊥ null in ℝⁿ, col ⊥ left null in ℝᵐ), with dimensions */
function fourSub(n, m, r) {
  const box = (x, t, a, b) => `<rect x="${x}" y="10" width="200" height="160" rx="10" fill="#f8fafc" stroke="#64748b"/><text x="${x + 100}" y="32" text-anchor="middle" font-size="16" font-weight="700">${t}</text>` +
    `<line x1="${x + 30}" y1="150" x2="${x + 170}" y2="150" stroke="#2563eb" stroke-width="4"/><text x="${x + 100}" y="140" text-anchor="middle" font-size="13" fill="#1d4ed8">${a}</text>` +
    `<line x1="${x + 30}" y1="150" x2="${x + 30}" y2="50" stroke="#dc2626" stroke-width="4"/><text x="${x + 40}" y="70" font-size="13" fill="#b91c1c">${b}</text>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 520 180" width="520" height="180" font-family="Helvetica">` +
    box(10, `R^${n}`, `Row A: dim ${r}`, `Null A: dim ${n - r}`) + box(310, `R^${m}`, `Col A: dim ${r}`, `Null A^T: dim ${m - r}`) +
    `<line x1="215" y1="95" x2="300" y2="95" stroke="#15803d" stroke-width="3"/><path d="M300,89 L310,95 L300,101 z" fill="#15803d"/><text x="260" y="85" text-anchor="middle" font-size="15" font-weight="700" fill="#15803d">x -&gt; Ax</text></svg>`;
}

// ---------- 5.2 ----------
const A2 = [[1, 1, 2], [2, 3, 5], [0, 1, 1], [1, 0, 1]];
must(info(A2).rank === 2 && [[1, 2, 0, 1], [1, 3, 1, 0]].every((c) => 2 * c[0] - c[1] + c[2] === 0 && -3 * c[0] + c[1] + c[3] === 0), "5.2a");
must(coords([[1, 2, 0, 1], [1, 3, 1, 0], [2, 5, 1, 1]].slice(0, 2), [1, 4, 2, -1]).join() === "-1,2", "5.2a solve");
const H2 = [[1, 2, -1, 0, 1], [2, 4, -1, 1, 3], [1, 2, 0, 1, 2]], I2 = info(H2);
const w2 = [-5, 1, -2, 1, 1];
must(mulv(H2, w2).every((x) => x === 0) && coords(I2.nul, w2).join() === "1,1,1", "5.2b");

// ---------- 5.3 ----------
const UA = [1, -1, 2, 0], UB = [2, 1, 1, 1], UC = [1, 2, -1, 1], W3 = T([UA, UB, UC]), I3 = info(W3);
must(I3.rank === 2 && I3.nul[0].join() === "1,-1,1", "5.3a");
must(coords([UA, UB], [3, 3, 0, 2]).join() === "-1,2", "5.3a member");
let out3 = false; try { coords([UA, UB], [3, 3, 1, 2]); } catch { out3 = true; } must(out3, "5.3a nonmember");
const V3 = [[1, 0, 1, 2], [2, 0, 2, 4], [0, 1, 1, 1], [1, 1, 2, 3], [1, 2, 0, 1]], J3 = info(T(V3));
must(J3.piv.join() === "0,2,4", "5.3b");
const E4 = [[1, 0, 0, 0], [0, 1, 0, 0], [0, 0, 1, 0], [0, 0, 0, 1]], X3 = T([V3[0], V3[2], V3[4], ...E4]), K3 = info(X3);
must(K3.piv.join() === "0,1,2,3", "5.3b ext");

// ---------- 5.4 ----------
const P4 = (k) => [[1, 0, 1, 1], [0, 1, 1, 2], [1, 1, k, 3], [2, 1, 3, k + 1]];
must([-3, 0, 1, 4, 7].every((k) => info(P4(k)).rank === 4) && info(P4(2)).rank === 3 && info(P4(3)).rank === 3, "5.4a");
const P4s = (k) => T(P4(k)), I4a = info(P4s(2)), I4b = info(P4s(3));
const U4 = [[1, 1, 0, 1], [0, 1, 1, 0], [1, 2, 1, 1], [1, -1, -2, 1]], C4 = [[1, -1, 1, 0], [1, 0, 0, -1]];
must(U4.every((u) => mulv(C4, u).every((x) => x === 0)) && info(U4).rank === 2 && info(C4).rank === 2, "5.4b");

// ---------- 5.6 ----------
const A6 = [[1, 2, 0, -1], [2, 4, 1, 1], [3, 6, 1, 0]], I6 = info(A6);
must(I6.rank === 2 && I6.piv.join() === "0,2" && I6.rows.map(vt).join() === "(1,2,0,-1),(0,0,1,3)", "5.6a");
must(mulv(A6, [3, -1, -3, 1]).every((x) => x === 0) && mulv(A6, [1, 1, 1, 1]).join() === "2,8,10", "5.6a null");
const B6 = [[1, 3, 1], [2, 5, 0], [1, 2, -1]], I6b = info(B6);
must(I6b.nul[0].join() === "5,-2,1", "5.6b");
const B6aug = B6.map((r, i) => [...r, [2, 3, 1][i]]), I6c = info(B6aug);
must(I6c.piv.join() === "0,1" && I6c.R.slice(0, 2).map((r) => r[3]).join() === "-1,1", "5.6b solve");

// ---------- 5.7 ----------
const B7 = [[1, -1, 2, 0, 1], [2, -2, 5, 1, 0], [3, -3, 7, 1, 1]], I7 = info(B7), J7 = info(T(B7));
must(I7.rank === 2 && J7.nul.length === 1 && J7.nul[0].join() === "-1,-1,1", "5.7a");

export const L3P = {
  "5.2": [
    L3(S`Let \(A=${M(A2)}\) and \(\vec b=(b_1,b_2,b_3,b_4)\).
(a) Row reduce \([A\mid\vec b]\) and find the conditions on \(\vec b\) for \(A\vec x=\vec b\) to be consistent.
(b) Explain why the set of such \(\vec b\) is a subspace of \(\mathbb R^4\), and give a basis of it.
(c) Is \(\vec b=(1,4,2,-1)\) in it? If so, give all solutions \(\vec x\).`,
      S`(a) \(2b_1-b_2+b_3=0\), \(-3b_1+b_2+b_4=0\); (b) it is \(\operatorname{Col}A\), basis \(\{(1,2,0,1),(1,3,1,0)\}\); (c) yes, \(\vec x=(-1,2,0)+t(-1,-1,1)\)`,
      [S`Write the augmented matrix: \[${am([[1, 1, 2, "b_1"], [2, 3, 5, "b_2"], [0, 1, 1, "b_3"], [1, 0, 1, "b_4"]])}\]`,
        S`Clear column 1. Operations: \(R_2\to R_2-2R_1,\ R_4\to R_4-R_1\). \[\longrightarrow\ ${am([[1, 1, 2, "b_1"], [0, 1, 1, "b_2-2b_1"], [0, 1, 1, "b_3"], [0, -1, -1, "b_4-b_1"]])}\]`,
        S`Clear column 2. Operations: \(R_1\to R_1-R_2,\ R_3\to R_3-R_2,\ R_4\to R_4+R_2\). \[\longrightarrow\ ${am([[1, 0, 1, "3b_1-b_2"], [0, 1, 1, "b_2-2b_1"], [0, 0, 0, "2b_1-b_2+b_3"], [0, 0, 0, "-3b_1+b_2+b_4"]])}\]`,
        S`(a) Rows 3 and 4 read \(0=\dots\): consistent exactly when \(2b_1-b_2+b_3=0\) and \(-3b_1+b_2+b_4=0\).`,
        S`(b) The \(\vec b\) that work are exactly the combinations \(x_1\vec a_1+x_2\vec a_2+x_3\vec a_3\), i.e. \(\operatorname{Col}A\), a span, so a subspace (equally: the solution set of two homogeneous equations). Pivot columns 1, 2 give the basis \(\{(1,2,0,1),(1,3,1,0)\}\); check both satisfy the two conditions: \(2-2+0=0\), \(-3+2+1=0\); \(2-3+1=0\), \(-3+3+0=0\) ✓.`,
        S`(c) \(2-4+2=0\) and \(-3+4-1=0\): yes. From the reduced rows: \(x_1=3b_1-b_2-x_3=-1-t\), \(x_2=b_2-2b_1-x_3=2-t\), \(x_3=t\). So \(\vec x=(-1,2,0)+t(-1,-1,1)\). Check: \[${M(A2)}${cvt([-1, 2, 0])}=${cvt([1, 4, 2, -1])}\ ✓\]`],
      F(matSvg(A2, [[0, 0], [1, 1]], false), 2.4)),
    L3(S`Let \(S=\{\vec x\in\mathbb R^5:\ x_1+2x_2-x_3+x_5=0,\ \ 2x_1+4x_2-x_3+x_4+3x_5=0,\ \ x_1+2x_2+x_4+2x_5=0\}\).
(a) Find a finite spanning set for \(S\) (one vector per free variable).
(b) Explain why \(S\) is a subspace and why your vectors are independent.
(c) Show that \(\vec w=${vt(w2)}\) is in \(S\) and write it as a combination of your spanning vectors.`,
      S`(a) \(\{${I2.nul.map(vt).join(",")}\}\); (c) \(\vec w\) = sum of the three vectors`,
      [...red(H2, "Row reduce the coefficient matrix"),
        S`(a) Pivots in columns 1 and 3; free \(x_2=r\), \(x_4=s\), \(x_5=t\). Rows: \(x_1=-2r-s-2t\), \(x_3=-s-t\). So \(\vec x=${comb(I2.nul)}\): \(S=\operatorname{Span}\{${I2.nul.map(vt).join(",")}\}\).`,
        S`(b) \(S\) is a span (equally: the solution set of a homogeneous system), so a subspace. Independent: in entries 2, 4, 5 (the free positions) the vectors show the identity pattern, so a combination is \(\vec 0\) only when \(r=s=t=0\). \(\dim S=3=5-\operatorname{rank}\).`,
        S`(c) Read \(r,s,t\) from the free entries of \(\vec w\): \(r=w_2=1\), \(s=w_4=1\), \(t=w_5=1\). Then \(x_1=-2-1-2=-5\) ✓ and \(x_3=-1-1=-2\) ✓, so \(\vec w=1\cdot${vt(I2.nul[0])}+1\cdot${vt(I2.nul[1])}+1\cdot${vt(I2.nul[2])}\). Check \(A\vec w\): \[${M(H2)}${cvt(w2)}=${cvt(mulv(H2, w2))}\ ✓\]`],
      F(matSvg(I2.R, pv(I2), false), 2.6)),
  ],
  "5.3": [
    L3(S`Let \(W=\{(a+2b+c,\ \ -a+b+2c,\ \ 2a+b-c,\ \ b+c):\ a,b,c\in\mathbb R\}\).
(a) Show that \(W\) is a subspace of \(\mathbb R^4\).
(b) Find a basis of \(W\) and \(\dim W\), and express the redundant spanning vector in terms of the basis.
(c) Decide whether \((3,3,0,2)\) and \((3,3,1,2)\) are in \(W\).`,
      S`(b) basis \(\{${vt(UA)},${vt(UB)}\}\), \(\dim W=2\), \(\vec u_3=-\vec u_1+\vec u_2\); (c) \((3,3,0,2)=-\vec u_1+2\vec u_2\in W\); \((3,3,1,2)\notin W\)`,
      [S`(a) Split by parameter: \[(a+2b+c,\ -a+b+2c,\ 2a+b-c,\ b+c)=a${cvt(UA)}+b${cvt(UB)}+c${cvt(UC)},\] so \(W=\operatorname{Span}\{\vec u_1,\vec u_2,\vec u_3\}\), a subspace.`,
        ...red(W3, "(b) Put \\(\\vec u_1,\\vec u_2,\\vec u_3\\) in the columns and row reduce"),
        S`Pivots in columns 1 and 2: basis \(\{\vec u_1,\vec u_2\}\), \(\dim W=2\). Column 3 of the RREF is \((-1,1,0,0)\): \(\vec u_3=-\vec u_1+\vec u_2\). Check: \(-${vt(UA)}+${vt(UB)}=${vt(UC)}\) ✓.`,
        S`(c) \(c_1\vec u_1+c_2\vec u_2=(c_1+2c_2,\ -c_1+c_2,\ 2c_1+c_2,\ c_2)\). For \((3,3,0,2)\): \(c_2=2\), \(c_1=3-4=-1\); entries 2, 3: \(1+2=3\) ✓, \(-2+2=0\) ✓. In \(W\).`,
        S`For \((3,3,1,2)\): the same \(c_1=-1\), \(c_2=2\) are forced by entries 4 and 1, but entry 3 gives \(0\ne1\). Not in \(W\).`],
      F(matSvg(I3.R, pv(I3), false), 2.2)),
    L3(S`Let \(\vec v_1=${vt(V3[0])}\), \(\vec v_2=${vt(V3[1])}\), \(\vec v_3=${vt(V3[2])}\), \(\vec v_4=${vt(V3[3])}\), \(\vec v_5=${vt(V3[4])}\), and \(U=\operatorname{Span}\{\vec v_1,\dots,\vec v_5\}\).
(a) Find a basis of \(U\) consisting of some of the \(\vec v_i\), and \(\dim U\).
(b) Write each discarded vector as a combination of the basis.
(c) Extend your basis to a basis of \(\mathbb R^4\) using standard basis vectors. Justify.`,
      S`(a) \(\{\vec v_1,\vec v_3,\vec v_5\}\), \(\dim U=3\); (b) \(\vec v_2=2\vec v_1\), \(\vec v_4=\vec v_1+\vec v_3\); (c) add \(\vec e_1\)`,
      [...red(T(V3), "(a) Put the five vectors in the columns and row reduce"),
        S`Pivots in columns 1, 3, 5: basis \(\{\vec v_1,\vec v_3,\vec v_5\}\), \(\dim U=3\).`,
        S`(b) RREF column 2 is \((2,0,0,0)\): \(\vec v_2=2\vec v_1\). Column 4 is \((1,1,0,0)\): \(\vec v_4=\vec v_1+\vec v_3\). Check: \(${vt(V3[0])}+${vt(V3[2])}=${vt(V3[3])}\) ✓.`,
        ...red(X3, "(c) Append \\(\\vec e_1,\\dots,\\vec e_4\\) after the basis and row reduce"),
        S`Pivots in columns 1–4: the first three are the basis and the fourth is \(\vec e_1\). So \(\{\vec v_1,\vec v_3,\vec v_5,\vec e_1\}\) is independent; 4 independent vectors in \(\mathbb R^4\) form a basis.`],
      F(matSvg(J3.R, pv(J3), false), 2.6)),
  ],
  "5.4": [
    L3(S`Let \(\vec v_1=(1,0,1,1)\), \(\vec v_2=(0,1,1,2)\), \(\vec v_3=(1,1,k,3)\), \(\vec v_4=(2,1,3,k+1)\).
(a) Row reduce the matrix with these vectors as columns and find all \(k\) for which they do <em>not</em> form a basis of \(\mathbb R^4\).
(b) For each such \(k\), find \(\dim\operatorname{Span}\{\vec v_1,\dots,\vec v_4\}\) and a basis from among the \(\vec v_i\).`,
      S`(a) \(k=2\) or \(k=3\); (b) dimension 3 in both cases; \(k=2\): \(\{\vec v_1,\vec v_2,\vec v_4\}\) (\(\vec v_3=\vec v_1+\vec v_2\)); \(k=3\): \(\{\vec v_1,\vec v_2,\vec v_3\}\) (\(\vec v_4=2\vec v_1+\vec v_2\))`,
      [S`Columns \(\vec v_1,\dots,\vec v_4\): \[${am([[1, 0, 1, 2], [0, 1, 1, 1], [1, 1, "k", 3], [1, 2, 3, "k+1"]], false)}\]`,
        S`Clear column 1: \(R_3\to R_3-R_1\), \(R_4\to R_4-R_1\). \[\longrightarrow\ ${am([[1, 0, 1, 2], [0, 1, 1, 1], [0, 1, "k-1", 1], [0, 2, 2, "k-1"]], false)}\]`,
        S`Clear column 2: \(R_3\to R_3-R_2\), \(R_4\to R_4-2R_2\). \[\longrightarrow\ ${am([[1, 0, 1, 2], [0, 1, 1, 1], [0, 0, "k-2", 0], [0, 0, 0, "k-3"]], false)}\]`,
        S`(a) Echelon form with pivots \(1,1,k-2,k-3\): four pivots unless \(k=2\) or \(k=3\). So not a basis exactly when \(k=2\) or \(k=3\).`,
        S`(b) \(k=2\): column 3 has no pivot, rank 3. Basis \(\{\vec v_1,\vec v_2,\vec v_4\}\); \(\vec v_3=(1,1,2,3)=\vec v_1+\vec v_2\) ✓. \(k=3\): column 4 has no pivot, rank 3. Basis \(\{\vec v_1,\vec v_2,\vec v_3\}\); \(\vec v_4=(2,1,3,4)=2\vec v_1+\vec v_2\) ✓. (The two \(k\) values can never both apply, so the rank never drops to 2.)`],
      F(matSvg(I4a.R, pv(I4a), false), 2.2)),
    L3(S`Let \(U\) be the span of ${ml(U4)}, and \(W=\{\vec x\in\mathbb R^4:\ x_1-x_2+x_3=0,\ \ x_1-x_4=0\}\).
(a) Find \(\dim U\).
(b) Find \(\dim W\).
(c) Show \(U\subseteq W\) and conclude \(U=W\). Justify the last step.`,
      S`(a) 2; (b) 2; (c) each spanning vector satisfies both equations; equal dimensions and \(U\subseteq W\) give \(U=W\)`,
      [...red(T(U4), "(a) Put the four vectors in the columns and row reduce"),
        S`Two pivots: \(\dim U=2\), basis \(\{(1,1,0,1),(0,1,1,0)\}\) (the third and fourth vectors are \(\vec u_1+\vec u_2\) and \(\vec u_1-2\vec u_2\)).`,
        ...red(C4, "(b) Row reduce the coefficient matrix of \\(W\\)"),
        S`Rank 2, so \(\dim W=4-2=2\) (free \(x_3\), \(x_4\)).`,
        S`(c) Products: \[${M(C4)}${M(T(U4))}=${M(C4.map(() => [0, 0, 0, 0]))}\] so every spanning vector of \(U\) is in \(W\); since \(W\) is a subspace, \(U\subseteq W\). A basis of \(U\) is 2 independent vectors in \(W\), and \(\dim W=2\), so it is also a basis of \(W\): \(U=W\).`],
      F(matSvg(C4, [[0, 0], [1, 1]], false), 2.2)),
  ],
  "5.6": [
    L3(S`Let \(A=${M(A6)}\).
(a) Row reduce \(A\) and give bases of \(\operatorname{Null}A\), \(\operatorname{Col}A\) and \(\operatorname{Row}A\).
(b) Decide whether \((2,5,7)\) and \((1,1,1)\) are in \(\operatorname{Col}A\).
(c) Decide whether \((1,2,2,5)\) is in \(\operatorname{Row}A\) and whether \((3,-1,-3,1)\) and \((1,1,1,1)\) are in \(\operatorname{Null}A\).`,
      S`(a) Null: \(\{(-2,1,0,0),(1,0,-3,1)\}\); Col: \(\{(1,2,3),(0,1,1)\}\); Row: \(\{(1,2,0,-1),(0,0,1,3)\}\); (b) yes, no; (c) yes; yes, no`,
      [...red(A6, "(a) Row reduce"),
        S`Pivots in columns 1 and 3. \(\operatorname{Col}A\): columns 1, 3 <em>of \(A\)</em>: \(\{(1,2,3),(0,1,1)\}\). \(\operatorname{Row}A\): \(\{(1,2,0,-1),(0,0,1,3)\}\). \(\operatorname{Null}A\): free \(x_2=s\), \(x_4=t\), \(x_1=-2s+t\), \(x_3=-3t\): \(\{(-2,1,0,0),(1,0,-3,1)\}\).`,
        S`(b) \(c_1(1,2,3)+c_2(0,1,1)\): for \((2,5,7)\), \(c_1=2\), \(c_2=1\), entry 3: \(6+1=7\) ✓, in \(\operatorname{Col}A\). For \((1,1,1)\): \(c_1=1\), \(c_2=-1\), entry 3: \(3-1=2\ne1\): not in.`,
        S`(c) \(d_1(1,2,0,-1)+d_2(0,0,1,3)\): entries 1, 3 give \(d_1=1\), \(d_2=2\): \((1,2,2,5)\) ✓, in \(\operatorname{Row}A\). Null: \[${M(A6)}${cvt([3, -1, -3, 1])}=${cvt([0, 0, 0])},\qquad ${M(A6)}${cvt([1, 1, 1, 1])}=${cvt([2, 8, 10])}\] so \((3,-1,-3,1)\in\operatorname{Null}A\) (it is \(-1\cdot(-2,1,0,0)+1\cdot(1,0,-3,1)\)) and \((1,1,1,1)\) is not.`],
      F(matSvg(I6.R, pv(I6), false), 2.2)),
    L3(S`Let \(A=${M(B6)}\).
(a) Find all \(h\) for which \((2,h,1)\in\operatorname{Col}A\). Describe \(\operatorname{Col}A\) geometrically.
(b) Find a basis of \(\operatorname{Null}A\).
(c) For that \(h\), solve \(A\vec x=(2,h,1)\) and write the answer as \(\vec p+\) (null space).`,
      S`(a) \(h=3\); \(\operatorname{Col}A\) is the plane \(-x_1+x_2-x_3=0\); (b) \(\{(5,-2,1)\}\); (c) \(\vec x=(-1,1,0)+t(5,-2,1)\)`,
      [...red(B6, "(a) Row reduce \\(A\\)"),
        S`Pivots in columns 1, 2: \(\operatorname{Col}A=\operatorname{Span}\{(1,2,1),(3,5,2)\}\), a plane through \(\vec 0\) with normal \((1,2,1)\times(3,5,2)=(-1,1,-1)\), i.e. \(-x_1+x_2-x_3=0\). \((2,h,1)\): \(-2+h-1=0\), so \(h=3\).`,
        S`(b) RREF row 1: \(x_1-5x_3=0\); row 2: \(x_2+2x_3=0\). Free \(x_3=t\): \(\operatorname{Null}A=\operatorname{Span}\{(5,-2,1)\}\).`,
        ...steps(B6aug, autoPlan(B6aug), { intro: S`(c) Write \([A\mid(2,3,1)]\)` }).steps,
        S`\(x_1=-1+5t\), \(x_2=1-2t\), \(x_3=t\): \(\vec x=(-1,1,0)+t(5,-2,1)\). Check: \[${M(B6)}${cvt([-1, 1, 0])}=${cvt([2, 3, 1])}\ ✓,\qquad ${M(B6)}${cvt([5, -2, 1])}=${cvt([0, 0, 0])}\ ✓\]`],
      planeFig([1, 2, 1], [3, 5, 2], { lu: "a₁", lv: "a₂", more: [[[2, 3, 1], "(2, 3, 1)", "green"]], len: 4.2, size: 0.8 })),
  ],
  "5.7": [
    L3(S`Let \(A=${M(B7)}\).
(a) Find bases and dimensions of \(\operatorname{Row}A\), \(\operatorname{Col}A\) and \(\operatorname{Null}A\), and verify rank–nullity.
(b) Find a basis of \(\operatorname{Null}A^T\) by row reducing \(A^T\), and verify \(\dim\operatorname{Null}A^T=m-\operatorname{rank}A\).
(c) Check with a product that your vector in (b) is orthogonal to every column of \(A\), and state what it says about the rows of \(A\).`,
      S`(a) Row: ${ml(I7.rows)}; Col: ${ml([[1, 2, 3], [2, 5, 7]])}; Null: ${ml(I7.nul)}; \(2+3=5\). (b) \(\{(-1,-1,1)\}\), \(1=3-2\). (c) \(R_3=R_1+R_2\)`,
      [...red(B7, "(a) Row reduce \\(A\\)"),
        S`Pivots in columns 1, 3: rank 2. \(\operatorname{Row}A=\operatorname{Span}\{${I7.rows.map(vt).join(",")}\}\); \(\operatorname{Col}A=\operatorname{Span}\{(1,2,3),(2,5,7)\}\) (columns 1, 3 of \(A\)). Free \(x_2=r\), \(x_4=s\), \(x_5=t\): \(\operatorname{Null}A=\operatorname{Span}\{${I7.nul.map(vt).join(",")}\}\). Rank–nullity: \(2+3=5=n\) ✓.`,
        ...red(T(B7), "(b) Row reduce \\(A^T\\)"),
        S`Free \(y_3=t\): \(y_1=-t\), \(y_2=-t\). \(\operatorname{Null}A^T=\operatorname{Span}\{(-1,-1,1)\}\), dimension \(1=3-2\) ✓.`,
        S`(c) \[${row([-1, -1, 1])}${M(B7)}=${row(mulv(T(B7), [-1, -1, 1]))}\] Each entry is \((-1,-1,1)\) dotted with a column: all zero, so it is orthogonal to \(\operatorname{Col}A\). Read as rows: \(-R_1-R_2+R_3=\vec 0\), i.e. \(R_3=R_1+R_2\).`],
      F(matSvg(I7.R, pv(I7), false), 2.6)),
    L3(S`A linear function \(f:\mathbb R^7\to\mathbb R^5\) is given by \(f(\vec x)=A\vec x\).
(a) What size is \(A\)? If \(\dim\operatorname{Null}A=3\), find \(\operatorname{rank}A\) and the dimensions of \(\operatorname{Row}A\), \(\operatorname{Col}A\) and \(\operatorname{Null}A^T\).
(b) With \(\dim\operatorname{Null}A=3\), is \(A\vec x=\vec b\) consistent for every \(\vec b\in\mathbb R^5\)? Can two different \(\vec x\) give the same output?
(c) What is the smallest possible \(\dim\operatorname{Null}A\) for any such \(f\)? Describe \(\operatorname{Col}A\) in that case.`,
      S`(a) \(5\times7\); rank 4; Row 4, Col 4, Null \(A^T\) 1; (b) no; yes; (c) 2, \(\operatorname{Col}A=\mathbb R^5\)`,
      [S`(a) Inputs in \(\mathbb R^7\) are the columns, outputs in \(\mathbb R^5\) the rows: \(A\) is \(5\times7\). Rank–nullity: \(\operatorname{rank}A=7-3=4\), so \(\dim\operatorname{Row}A=\dim\operatorname{Col}A=4\), and \(\dim\operatorname{Null}A^T=5-4=1\).`,
        S`(b) \(\dim\operatorname{Col}A=4\lt5\), so \(\operatorname{Col}A\ne\mathbb R^5\): some \(\vec b\) (any with nonzero dot product with the basis vector of \(\operatorname{Null}A^T\)) give an inconsistent system. Since \(\operatorname{Null}A\ne\{\vec 0\}\), \(A\vec x=A(\vec x+\vec z)\) for every \(\vec z\in\operatorname{Null}A\): yes.`,
        S`(c) \(\operatorname{rank}A\le\min(5,7)=5\), so \(\dim\operatorname{Null}A=7-\operatorname{rank}A\ge2\). With nullity 2, rank 5 \(=m\): \(\operatorname{Col}A=\mathbb R^5\) (every \(\vec b\) is reached) and \(\operatorname{Null}A^T=\{\vec 0\}\).`],
      F(fourSub(7, 5, 4), 3.4)),
  ],
};
