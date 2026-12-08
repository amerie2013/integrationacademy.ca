// LINALG1 chapter 5 — exam-level Hard level for the lessons (2026-12 upgrade): 3 chained hard practice questions per
// lesson; a new second challenge for 5.3 ("vectors of the form …" with three parameters and a dependent spanning set,
// reduced to a basis by pivot columns) and a new first challenge for 5.7 (all four fundamental subspaces of one
// matrix, including Null Aᵀ). Every basis, dimension and coordinate is computed in xk5.mjs from the matrix shown.
import { q, num, choice, vec } from "./lib.mjs";
import { matSvg } from "./ws/fig2.mjs";
import { M, vt, T, info, red, coords, mulv, comb } from "./xk5.mjs";

const S = String.raw;
const must = (ok, msg) => { if (!ok) throw new Error(`hard5: ${msg}`); };

// ---------- 5.1 ----------
export const H51 = { qs: [
  q("hard", S`For which \(k\) is \(S=\{\vec x\in\mathbb R^3:\ x_1-2x_2+x_3=k^2-3k+2,\ \ x_2=(k-1)x_3^2\}\) a subspace?`, num(1),
    "Both conditions must be homogeneous and linear.", [S`\(\vec 0\in S\) needs \(k^2-3k+2=(k-1)(k-2)=0\): \(k=1\) or \(k=2\).`,
      S`\(k=2\): \((1,1,1)\in S\) (\(1-2+1=0\), \(1=1^2\)), but \(2(1,1,1)=(2,2,2)\) has \(x_2=2\ne4=x_3^2\). Not closed under scaling: not a subspace.`,
      S`\(k=1\): \(S=\{x_1-2x_2+x_3=0,\ x_2=0\}\), the solution set of a homogeneous system: a subspace.`], S`\(k=1\)`),
  q("hard", S`Which of these is a subspace of \(\mathbb R^4\)?`, choice([
    S`\(\{(a-b,\ 2a,\ b,\ a+b): a,b\in\mathbb R\}\)`, S`\(\{\vec x: x_1x_2=0\}\)`, S`\(\{\vec x: x_1+x_2+x_3+x_4=1\}\)`, S`\(\{\vec x: x_1\ge0\}\)`], 0),
    "Look for a span, and test the others with a counterexample.", [S`\((a-b,2a,b,a+b)=a(1,2,0,1)+b(-1,0,1,1)\): a span, so a subspace.`,
      S`\((1,0,0,0)+(0,1,0,0)\) leaves \(x_1x_2=0\); \(\vec 0\) is not in the hyperplane with right side 1; \(-1\cdot(1,0,0,0)\) leaves \(x_1\ge0\).`], S`the span`),
  q("hard", S`\(S\) is a subspace of \(\mathbb R^4\) containing \(\vec u=(1,2,0,1)\) and \(\vec v=(0,1,1,-1)\). The combination \(a\vec u+b\vec v\) with first entry 2 and last entry 0 must lie in \(S\). Find its second entry.`, num(6),
    "First entry: a = 2. Last entry: a − b = 0.", [S`\(a=2\), \(a-b=0\Rightarrow b=2\).`, S`\(2(1,2,0,1)+2(0,1,1,-1)=(2,6,2,0)\); closure under addition and scaling puts it in \(S\).`], S`\(6\)`),
] };

// ---------- 5.2 ----------
const V52 = [[1, 1, 0, 2], [0, 1, 1, 1], [1, 0, 1, 1]];
must(coords(V52, [2, 3, 1, 5]).join() === "2,1,0", "5.2 h");
const C52 = [[1, 0, 1], [2, 1, 3], [1, 1, 2], [0, 1, 1]];
must(coords([[1, 2, 1, 0], [0, 1, 1, 1]], [2, 5, 3, 1]).join() === "2,1", "5.2 b");
const D52 = [[1, 2, -1, 0], [2, 4, -2, 0], [0, 1, 1, 1], [1, 3, 0, 1]];
must(info(T(D52)).rank === 2, "5.2 dim");
export const H52 = { qs: [
  q("hard", S`For which \(h\) is \((2,h,1,5)\) in \(\operatorname{Span}\{(1,1,0,2),(0,1,1,1),(1,0,1,1)\}\)?`, num(3),
    "Write c₁, c₂, c₃ entry by entry; entries 1, 3, 4 fix them.", [S`\(c_1+c_3=2\), \(c_1+c_2=h\), \(c_2+c_3=1\), \(2c_1+c_2+c_3=5\).`,
      S`Entry 4 minus entry 3: \(2c_1=4\), so \(c_1=2\), \(c_3=0\), \(c_2=1\).`, S`\(h=c_1+c_2=3\). Check: \(2(1,1,0,2)+(0,1,1,1)=(2,3,1,5)\) ✓.`], S`\(3\)`),
  q("hard", S`\(A=${M(C52)}\). The vector \(\vec b=(2,5,b_3,1)\) makes \(A\vec x=\vec b\) consistent. Find \(b_3\).`, num(3),
    "Column 3 = column 1 + column 2, so Col A is spanned by the first two columns.", [S`\(c_1(1,2,1,0)+c_2(0,1,1,1)\): entry 1 gives \(c_1=2\), entry 4 gives \(c_2=1\).`,
      S`Entry 2: \(4+1=5\) ✓. Entry 3: \(b_3=2+1=3\).`], S`\(3\)`),
  q("hard", S`What is the smallest number of vectors that span the same subspace as \(\{(1,2,-1,0),(2,4,-2,0),(0,1,1,1),(1,3,0,1)\}\)?`, num(2),
    "Look for vectors that are combinations of others.", [S`\((2,4,-2,0)=2(1,2,-1,0)\) and \((1,3,0,1)=(1,2,-1,0)+(0,1,1,1)\).`,
      S`\((1,2,-1,0)\) and \((0,1,1,1)\) are not parallel, so the span is a plane: 2 vectors.`], S`\(2\)`),
] };

// ---------- 5.3 ----------
const UA = [1, 0, 2, 1], UB = [-1, 1, -1, 0], UC = [-1, 2, 0, 1];
const W53 = T([UA, UB, UC]), I53 = info(W53);
must(I53.rank === 2 && I53.piv.join() === "0,1" && I53.nul[0].join() === "-1,-2,1", "5.3 item");
const B53 = [[1, 0, 1, 1], [0, 1, 1, -1], [1, 1, 0, 2]], X53 = [5, 2, 1, 9];
must(coords(B53, X53).join() === "2,-1,3", "5.3 coords");
export const H53 = {
  item: ["“Vectors of the form …” with a dependent spanning set",
    S`Let \(W=\{(a-b-c,\ \ b+2c,\ \ 2a-b,\ \ a+c):\ a,b,c\in\mathbb R\}\). Show that \(W\) is a subspace of \(\mathbb R^4\), find a basis of \(W\) and its dimension, and write the redundant vector as a combination of the basis.`,
    [S`Split by parameter: \[(a-b-c,\ b+2c,\ 2a-b,\ a+c)=a${M(UA.map((x) => [x]))}+b${M(UB.map((x) => [x]))}+c${M(UC.map((x) => [x]))}.\] So \(W=\operatorname{Span}\{\vec u_1,\vec u_2,\vec u_3\}\) with \(\vec u_1=${vt(UA)}\), \(\vec u_2=${vt(UB)}\), \(\vec u_3=${vt(UC)}\): a span, hence a subspace.`,
      ...red(W53, S`Put the three vectors in the columns of a matrix and row reduce`),
      S`Pivots in columns 1 and 2 only. So \(\vec u_1,\vec u_2\) are independent and \(\vec u_3\) is redundant. Basis \(\{\vec u_1,\vec u_2\}=\{${vt(UA)},\ ${vt(UB)}\}\), \(\dim W=2\) (not 3: three parameters do not guarantee three dimensions).`,
      S`Column 3 of the RREF is \((1,2,0,0)\), so \(\vec u_3=1\,\vec u_1+2\,\vec u_2\). Check: \[${M(W53.map((r) => [r[0], r[1]]))}${M([[1], [2]])}=${M(mulv(W53.map((r) => [r[0], r[1]]), [1, 2]).map((x) => [x]))}=\vec u_3\ ✓\]`],
    S`basis \(\{${vt(UA)},\ ${vt(UB)}\}\), \(\dim W=2\), \(\vec u_3=\vec u_1+2\vec u_2\)`,
    matSvg(I53.R, I53.piv.map((c, i) => [i, c]), false)],
  qs: [
    q("hard", S`Find \(\dim\{(a-2b+c,\ 2a-4b+3c,\ -a+2b+c): a,b,c\in\mathbb R\}\).`, num(2),
      "Write the set as a span of three vectors and count pivots.", [S`Span of \((1,2,-1)\), \((-2,-4,2)\), \((1,3,1)\).`,
        S`\((-2,-4,2)=-2(1,2,-1)\); \((1,2,-1)\) and \((1,3,1)\) are not parallel. Two pivots: dimension 2.`], S`\(2\)`),
    q("hard", S`To extend \(\{(1,1,0,0),(0,1,1,0)\}\) to a basis of \(\mathbb R^4\), row reduce \([\vec v_1\ \vec v_2\ \vec e_1\ \vec e_2\ \vec e_3\ \vec e_4]\) and keep the pivot columns. Which standard vectors are kept?`,
      choice([S`\(\vec e_1\) and \(\vec e_4\)`, S`\(\vec e_2\) and \(\vec e_4\)`, S`\(\vec e_3\) and \(\vec e_4\)`, S`\(\vec e_1\) and \(\vec e_2\)`], 0),
      "Ask, left to right, whether each column is a combination of the earlier ones.", [S`\(\operatorname{Span}\{\vec v_1,\vec v_2\}=\{(a,a+b,b,0)\}\): \(\vec e_1\) would need \(a=1\), \(b=0\), \(a+b=0\): impossible, so \(\vec e_1\) is a pivot column.`,
        S`\(\vec v_1,\vec v_2,\vec e_1\) span all vectors with \(x_4=0\), which contain \(\vec e_2,\vec e_3\) (free columns); \(\vec e_4\) is not among them (pivot).`], S`\(\vec e_1,\vec e_4\)`),
    q("hard", S`\(\mathcal B=\{${B53.map(vt).join(",")}\}\) is a basis of a subspace \(W\subseteq\mathbb R^4\), and \(\vec x=${vt(X53)}\in W\). Find the third coordinate of \(\vec x\) in \(\mathcal B\).`, num(3),
      "Solve the 4 × 3 system with the basis vectors as columns.", [S`\(c_1${vt(B53[0])}+c_2${vt(B53[1])}+c_3${vt(B53[2])}=${vt(X53)}\): entries 1–3 give \(c_1+c_3=5\), \(c_2+c_3=2\), \(c_1+c_2=1\).`,
        S`Adding: \(2(c_1+c_2+c_3)=8\), so \(c_1+c_2+c_3=4\) and \(c_3=4-1=3\), \(c_1=2\), \(c_2=-1\). Entry 4: \(2+1+6=9\) ✓.`], S`\(3\)`),
  ],
};

// ---------- 5.4 ----------
const E54 = [[1, -1, 1, 0, 0], [0, 1, 0, 1, -1], [1, 0, 1, 1, -1]];
must(5 - info(E54).rank === 3, "5.4 dim");
const S54 = (k) => T([[1, 2, 1, 0], [0, 1, k, 1], [1, 3, 2, 1], [2, 5, 3, 1]]);
must(info(S54(1)).rank === 2 && info(S54(0)).rank === 3 && info(S54(3)).rank === 3, "5.4 k");
export const H54 = { qs: [
  q("hard", S`Find \(\dim\{\vec x\in\mathbb R^5:\ x_1-x_2+x_3=0,\ \ x_2+x_4-x_5=0,\ \ x_1+x_3+x_4-x_5=0\}\).`, num(3),
    "Dimension = 5 − rank; one equation may be redundant.", [S`Equation 3 = equation 1 + equation 2, so the coefficient matrix has rank 2.`,
      S`\(\dim=5-2=3\) (three free variables).`], S`\(3\)`),
  q("hard", S`For which \(k\) is \(\dim\operatorname{Span}\{(1,2,1,0),(0,1,k,1),(1,3,2,1),(2,5,3,1)\}=2\)?`, num(1),
    "Compare the last two vectors with combinations of the first two.", [S`\((1,3,2,1)-(1,2,1,0)=(0,1,1,1)\) and \((2,5,3,1)-2(1,2,1,0)=(0,1,1,1)\).`,
      S`So the span is \(\operatorname{Span}\{(1,2,1,0),(0,1,k,1),(0,1,1,1)\}\): dimension 2 exactly when \((0,1,k,1)=(0,1,1,1)\), i.e. \(k=1\); otherwise 3.`], S`\(k=1\)`),
  q("hard", S`\(\vec v_1,\vec v_2,\vec v_3\in\mathbb R^7\) are independent, \(\vec v_4=\vec v_1+\vec v_2\) and \(\vec v_5=\vec v_2-\vec v_3\). How many vectors must be added to a basis of \(\operatorname{Span}\{\vec v_1,\dots,\vec v_5\}\) to get a basis of \(\mathbb R^7\)?`, num(4),
    "First find the dimension of the span.", [S`\(\vec v_4,\vec v_5\) are redundant, so the span has dimension 3.`, S`A basis of \(\mathbb R^7\) has 7 vectors: add \(7-3=4\).`], S`\(4\)`),
] };

// ---------- 5.5 ----------
const W55 = [[1, 1, 1, 1], [1, -1, 1, -1], [1, 1, -1, -1]], X55 = [6, 2, 4, 0];
must(coords(W55, X55).join() === "3,2,1", "5.5 coords");
const O55 = [[1, 2, 2], [2, 1, -2], [2, -2, 1]];
must(O55[0][0] * O55[2][0] + O55[0][1] * O55[2][1] + O55[0][2] * O55[2][2] === 0 && O55[1].reduce((s, x, i) => s + x * O55[2][i], 0) === 0, "5.5 orth");
export const H55 = { qs: [
  q("hard", S`\(\{${W55.map(vt).join(",")}\}\) is an orthogonal basis of a subspace \(W\), and \(\vec x=${vt(X55)}\in W\). Find the coefficient of \(${vt(W55[1])}\) in \(\vec x\).`, num(2),
    "c = (x · w)/(w · w) — no system needed.", [S`\(\vec x\cdot\vec w_2=6-2+4-0=8\), \(\vec w_2\cdot\vec w_2=4\): \(c_2=2\).`,
      S`Also \(c_1=12/4=3\), \(c_3=4/4=1\); check \(3\vec w_1+2\vec w_2+\vec w_3=(6,2,4,0)\) ✓.`], S`\(2\)`),
  q("hard", S`\(\vec w_1=(1,2,2)\) and \(\vec w_2=(2,1,-2)\) are orthogonal. Find \(a\) so that \(\vec w_3=(a,b,1)\) is orthogonal to both.`, num(2),
    "Two dot-product equations in a, b.", [S`\(a+2b+2=0\) and \(2a+b-2=0\).`, S`From the second, \(b=2-2a\); then \(a+4-4a+2=0\Rightarrow a=2\), \(b=-2\). \(\vec w_3=(2,-2,1)\).`], S`\(2\)`),
  q("hard", S`\(\vec u_1,\vec u_2,\vec u_3\) are the unit vectors along \((1,2,2)\), \((2,1,-2)\), \((2,-2,1)\) (an orthonormal basis of \(\mathbb R^3\)). Find the \(\vec u_3\)-coordinate of \((9,0,0)\).`, num(6),
    "Orthonormal: the coordinate is x · u₃.", [S`Each vector has length 3, so \(\vec u_3=\tfrac13(2,-2,1)\).`, S`\((9,0,0)\cdot\tfrac13(2,-2,1)=\tfrac{18}{3}=6\).`], S`\(6\)`),
] };

// ---------- 5.6 ----------
const C56 = [[1, 0, 1], [1, 1, 2], [2, 1, 3], [0, 1, 1]];
must(coords([[1, 1, 2, 0], [0, 1, 1, 1]], [1, 2, 3, 1]).join() === "1,1" && info(C56).rank === 2, "5.6 col");
const A56 = [[1, 1, 0, 3], [2, 1, -1, 4], [3, 2, -1, 7]], I56 = info(A56);
must(I56.rows.map(vt).join() === "(1,0,-1,1),(0,1,1,2)", "5.6 rows");
must(mulv(A56, [3, 0, 2, -1]).every((x) => x === 0), "5.6 null");
export const H56 = { qs: [
  q("hard", S`For which \(h\) is \((1,h,3,1)\) in \(\operatorname{Col}A\), where \(A=${M(C56)}\)?`, num(2),
    "Column 3 = column 1 + column 2: use only the first two.", [S`\(c_1(1,1,2,0)+c_2(0,1,1,1)=(1,h,3,1)\): entry 1 gives \(c_1=1\), entry 4 gives \(c_2=1\).`,
      S`Entry 3: \(2+1=3\) ✓. Entry 2: \(h=1+1=2\).`], S`\(2\)`),
  q("hard", S`Find \(h\) so that \((1,3,h,7)\) is in \(\operatorname{Row}A\), where \(A=${M(A56)}\).`, num(2),
    "Row reduce: the nonzero rows of the RREF are a basis of Row A.", [...red(A56, "Row reduce"),
      S`\(\operatorname{Row}A=\operatorname{Span}\{(1,0,-1,1),(0,1,1,2)\}\). Entries 1, 2 give the multipliers 1 and 3: \((1,0,-1,1)+3(0,1,1,2)=(1,3,2,7)\).`, S`Entry 4 matches (7 ✓), so \(h=2\).`], S`\(2\)`),
  q("hard", S`Same \(A=${M(A56)}\). The vector \((a,b,2,-1)\) is in \(\operatorname{Null}A\). Find \(a\).`, num(3),
    "Read the null space from the RREF: free x₃, x₄.", [S`From the RREF: \(x_1=x_3-x_4\), \(x_2=-x_3-2x_4\).`,
      S`\(x_3=2\), \(x_4=-1\): \(x_1=3\), \(x_2=0\). Check \(A(3,0,2,-1)=\vec 0\) ✓.`], S`\(3\)`),
] };

// ---------- 5.7 ----------
const A57 = [[1, 2, 1, 0, 3], [2, 4, 1, 1, 4], [3, 6, 2, 1, 7], [0, 0, 1, -1, 2]], I57 = info(A57), J57 = info(T(A57));
must(I57.rank === 2 && I57.piv.join() === "0,2" && J57.nul.map(vt).join() === "(-1,-1,1,0),(-2,1,0,1)", "5.7 item");
const row = (y) => S`\begin{bmatrix}${y.join("&")}\end{bmatrix}`;
export const H57 = {
  item: ["All four fundamental subspaces",
    S`For \(A=${M(A57)}\), find a basis and the dimension of \(\operatorname{Col}A\), \(\operatorname{Row}A\), \(\operatorname{Null}A\) and \(\operatorname{Null}A^T\). Check rank–nullity for both \(A\) and \(A^T\).`,
    [...red(A57, "Row reduce \\(A\\)"),
      S`Pivots in columns 1 and 3: \(\operatorname{rank}A=2\). \(\operatorname{Col}A\): columns 1 and 3 <em>of \(A\)</em>, \(\{(1,2,3,0),(1,1,2,1)\}\), dimension 2 (in \(\mathbb R^4\)). \(\operatorname{Row}A\): nonzero rows of the RREF, \(\{${I57.rows.map(vt).join(",\\ ")}\}\), dimension 2 (in \(\mathbb R^5\)).`,
      S`\(\operatorname{Null}A\): free \(x_2=r\), \(x_4=s\), \(x_5=t\): \(\vec x=${comb(I57.nul)}\). Dimension 3, and \(2+3=5=n\) ✓.`,
      ...red(T(A57), "Row reduce \\(A^T\\)"),
      S`\(\operatorname{Null}A^T\): free \(y_3=s\), \(y_4=t\): \(\vec y=${comb(J57.nul, ["s", "t"])}\). Dimension 2, and \(\operatorname{rank}A^T+2=2+2=4=m\) ✓.`,
      S`Check with products: \(A^T\vec y=\vec 0\) means \(\vec y^{\,T}A=\vec 0^T\): \[${row(J57.nul[0])}A=${row(mulv(T(A57), J57.nul[0]))},\qquad ${row(J57.nul[1])}A=${row(mulv(T(A57), J57.nul[1]))}.\] So \(-R_1-R_2+R_3=\vec 0\) and \(-2R_1+R_2+R_4=\vec 0\): the left null space records the dependencies among the rows, and each \(\vec y\) is orthogonal to every column of \(A\).`],
    S`dim Col = dim Row = 2, dim Null A = 3, dim Null Aᵀ = 2`,
    matSvg(I57.R, I57.piv.map((c, i) => [i, c]), false)],
  qs: [
    q("hard", S`\(f:\mathbb R^{11}\to\mathbb R^8\), \(f(\vec x)=A\vec x\), and \(\dim\operatorname{Null}A=5\). Find \(\dim\operatorname{Null}A^T\).`, num(2),
      "A is 8 × 11. Rank first, then rank–nullity for Aᵀ.", [S`\(A\) is \(8\times11\); \(\operatorname{rank}A=11-5=6\).`, S`\(A^T\) is \(11\times8\): \(\dim\operatorname{Null}A^T=8-6=2\).`], S`\(2\)`),
    q("hard", S`\(A\) is \(5\times7\) and \(\dim\operatorname{Null}A^T=2\). Find \(\dim\operatorname{Null}A\).`, num(4),
      "dim Null Aᵀ = m − rank.", [S`\(\operatorname{rank}A=5-2=3\).`, S`\(\dim\operatorname{Null}A=7-3=4\).`], S`\(4\)`),
    q("hard", S`\(A\) is \(4\times6\) and \(A\vec x=\vec b\) is consistent for every \(\vec b\in\mathbb R^4\). Which statement is true?`,
      choice([S`\(\dim\operatorname{Null}A=2\) and \(\operatorname{Null}A^T=\{\vec 0\}\)`, S`\(\dim\operatorname{Null}A=0\)`, S`\(\dim\operatorname{Col}A=6\)`, S`\(\dim\operatorname{Row}A=2\)`], 0),
      "Consistent for every b means Col A = ℝ⁴.", [S`\(\operatorname{rank}A=4\), so \(\dim\operatorname{Null}A=6-4=2\) and \(\dim\operatorname{Null}A^T=4-4=0\).`, S`\(\dim\operatorname{Col}A=\dim\operatorname{Row}A=4\).`], S`the first`),
  ],
};
