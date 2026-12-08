// LINALG1 chapter 4 — exam-level Hard level for the lessons (2026-12 upgrade): 3 chained hard practice questions per
// lesson with 4–5 vectors in ℝ⁴, parameters (quadratics in the span / dependence conditions), dependence relations
// read from the RREF, and pruning a dependent set to a basis with the pivot columns. New first challenges for 4.3
// (four vectors in ℝ⁴ with a parameter, both dependence relations) and 4.5 (five vectors in ℝ⁴ pruned to a basis).
// Every rank, relation and coordinate is computed in xk4.mjs from the vectors shown and checked.
import { q, num, choice, vec } from "./lib.mjs";
import { matSvg } from "./ws/fig2.mjs";
import { M, vt, T, info, red, coords, mulv } from "./xk4.mjs";

const S = String.raw;
const must = (ok, msg) => { if (!ok) throw new Error(`hard4: ${msg}`); };
const same = (a, b) => a.length === b.length && a.every((x, i) => Math.abs(x - b[i]) < 1e-9);
const comb = (cs, vs) => vs[0].map((_, i) => vs.reduce((s, u, k) => s + cs[k] * u[i], 0));
const colM = (vs) => T(vs); // vectors as the columns of a matrix
const det = (m) => (m.length === 1 ? m[0][0] : m[0].reduce((s, a, j) => s + (j % 2 ? -1 : 1) * a * det(m.slice(1).map((r) => r.filter((_, c) => c !== j))), 0));

// ---------- 4.1 ----------
must(same(comb([2, 1], [[1, 0, 2, 1], [0, 1, -1, 1]]), [2, 1, 3, 3]), "4.1a");
must(same(comb([3, 1], [[1, 2, 1, 0], [0, 1, 1, 1]]), [3, 7, 4, 1]), "4.1b");
must([2, -1].every((k) => same(comb([k, 2], [[1, 0, 1, 2], [0, 1, 1, -1]]), [k, 2, k * k, 2 * k - 2])), "4.1c");
export const H41 = { qs: [
  q("hard", S`For which \(h\) is \((2,h,3,3)\) in \(\operatorname{Span}\{(1,0,2,1),(0,1,-1,1)\}\)?`, num(1),
    "Entries 1 and 2 fix the two coefficients.", [S`\(c_1(1,0,2,1)+c_2(0,1,-1,1)=(c_1,\ c_2,\ 2c_1-c_2,\ c_1+c_2)\): \(c_1=2\), \(c_2=h\).`,
      S`Entry 3: \(4-h=3\Rightarrow h=1\). Entry 4: \(2+1=3\) ✓.`, S`Check: \(2(1,0,2,1)+(0,1,-1,1)=(2,1,3,3)\) ✓.`], S`\(1\)`),
  q("hard", S`\((3,b_2,b_3,1)\in\operatorname{Span}\{(1,2,1,0),(0,1,1,1)\}\). Find \(b_2\).`, num(7),
    "Entries 1 and 4 fix the coefficients.", [S`\(s(1,2,1,0)+t(0,1,1,1)=(s,\ 2s+t,\ s+t,\ t)\): \(s=3\), \(t=1\).`,
      S`\(b_2=2(3)+1=7\) (and \(b_3=4\)). The span is the set where \(x_2=2x_1+x_4\) and \(x_3=x_1+x_4\).`], S`\(7\)`),
  q("hard", S`Find every \(k\) for which \((k,\ 2,\ k^2,\ 2k-2)\in\operatorname{Span}\{(1,0,1,2),(0,1,1,-1)\}\). Enter the product of all such \(k\).`, num(-2),
    "Entries 1 and 2 fix the coefficients; entry 3 gives a quadratic.", [S`\(a(1,0,1,2)+b(0,1,1,-1)=(a,\ b,\ a+b,\ 2a-b)\): \(a=k\), \(b=2\).`,
      S`Entry 4: \(2k-2=2k-2\) always. Entry 3: \(k+2=k^2\Rightarrow(k-2)(k+1)=0\).`, S`\(k=2\) or \(k=-1\): product \(-2\).`], S`\(-2\)`),
] };

// ---------- 4.2 ----------
const F42 = (k) => [[1, 0, 1, 0], [0, 1, 0, 1], [1, 1, k, 0], [0, 1, 1, k]];
must([-3, -1, 0, 1, 2, 5].every((k) => det(colM(F42(k))) === (k - 1) ** 2 + 1), "4.2a");
const D42 = [[1, 1, 0, 0], [0, 1, 1, 0], [1, 2, 1, 0], [0, 0, 1, 1], [1, 0, -1, 0]];
const I42 = info(colM(D42));
must(I42.rank === 3 && same(I42.piv, [0, 1, 3]), "4.2b");
must(same(coords([[1, 0, 1, 1], [0, 1, 1, 2], [1, 1, 1, 0]], [1, 1, 2, 3]), [1, 1, 0]), "4.2c");
export const H42 = { qs: [
  q("hard", S`For which \(k\) do \((1,0,1,0)\), \((0,1,0,1)\), \((1,1,k,0)\), \((0,1,1,k)\) span \(\mathbb R^4\)?`, choice(["for every k", "for every k except k = 1", "for no k", "only for k = 1"], 0),
    "Reduce the matrix with these columns; track the last pivot.", [S`Put the vectors in the columns and expand (or reduce): \(\det=k^2-2k+2=(k-1)^2+1\).`,
      S`\((k-1)^2+1\ge1\gt0\) for every real \(k\): four pivots, so they always span \(\mathbb R^4\).`], S`for every \(k\)`),
  q("hard", S`What is the dimension of \(\operatorname{Span}\{(1,1,0,0),(0,1,1,0),(1,2,1,0),(0,0,1,1),(1,0,-1,0)\}\)?`, num(3),
    "Count the pivots of the 4 × 5 matrix with these columns.", [S`\(\vec v_3=\vec v_1+\vec v_2\) and \(\vec v_5=\vec v_1-\vec v_2\); reduction gives pivots in columns 1, 2, 4.`,
      S`Three pivots: the span is 3-dimensional (it does not fill \(\mathbb R^4\): no pivot in row 4).`], S`\(3\)`),
  q("hard", S`\((1,1,2,b_4)\in\operatorname{Span}\{(1,0,1,1),(0,1,1,2),(1,1,1,0)\}\). Find \(b_4\).`, num(3),
    "Solve with entries 1–3, then read entry 4.", [S`\(c_1+c_3=1\), \(c_2+c_3=1\), \(c_1+c_2+c_3=2\). Add the first two and subtract the third: \(c_3=0\), so \(c_1=c_2=1\).`,
      S`Entry 4: \(b_4=c_1+2c_2+0=3\).`], S`\(3\)`),
] };

// ---------- 4.3 ----------
const V43 = (k) => [[1, 1, 0, 1], [0, 1, 1, k], [1, 2, k, 2], [1, 0, 1, 1]];
must([-3, -2, 0, 1, 2, 3].every((k) => det(colM(V43(k))) === (k + 2) * (k - 1)), "4.3 item det");
must(same(comb([-1, -1, 1, 0], V43(1)), [0, 0, 0, 0]) && same(comb([-5, 1, 2, 3], V43(-2)), [0, 0, 0, 0]), "4.3 item rel");
const W43 = (k) => [[1, 2, 0, 1], [0, 1, 1, 1], [1, k, k * k - 4, k - 1]];
must([2, -1].every((k) => info(colM(W43(k))).rank === 2) && [0, 1, 3].every((k) => info(colM(W43(k))).rank === 3), "4.3a");
const R43 = [[1, 0, 2, 1], [0, 1, 1, 1], [1, 1, 0, 0]];
const r4 = comb([2, -1, 3], R43);
must(same(r4, [5, 2, 3, 1]) && info(colM(R43)).rank === 3 && same(coords(R43, r4), [2, -1, 3]), "4.3b");
const MK = (k) => [[1, 0, 1, 1], [1, 1, 2, 0], [0, 1, k, 1], [1, k, 2, 1]];
export const H43 = {
  item: ["A parameter in four vectors of ℝ⁴",
    S`Let \(\vec v_1=(1,1,0,1)\), \(\vec v_2=(0,1,1,k)\), \(\vec v_3=(1,2,k,2)\), \(\vec v_4=(1,0,1,1)\). Find every \(k\) for which \(\{\vec v_1,\vec v_2,\vec v_3,\vec v_4\}\) is dependent, and for each such \(k\) give a dependence relation.`,
    [S`Put the vectors in the columns: \[A=${M(MK("k"))}.\]`,
      S`\(R_2\to R_2-R_1\), \(R_4\to R_4-R_1\): rows \((0,1,1,-1)\) and \((0,k,1,0)\). Then \(R_3\to R_3-R_2\), \(R_4\to R_4-kR_2\): \[${M([[1, 0, 1, 1], [0, 1, 1, -1], [0, 0, "k-1", 2], [0, 0, "1-k", "k"]])}\]`,
      S`\(R_4\to R_4+R_3\): \[${M([[1, 0, 1, 1], [0, 1, 1, -1], [0, 0, "k-1", 2], [0, 0, 0, "k+2"]])}\] Four pivots unless \(k-1=0\) or \(k+2=0\). So the set is dependent exactly for \(k=1\) and \(k=-2\).`,
      S`\(k=1\): row 3 is \((0,0,0,2)\), so column 3 has no pivot (\(x_3\) free). Back-substitute with \(x_3=1\): \(x_4=0\), \(x_2=-1\), \(x_1=-1\). Relation \(-\vec v_1-\vec v_2+\vec v_3=\vec 0\), i.e. \(\vec v_3=\vec v_1+\vec v_2\): \((1,1,0,1)+(0,1,1,1)=(1,2,1,2)\) ✓.`,
      S`\(k=-2\): row 4 is zero, \(x_4\) free. Row 3: \(-3x_3+2x_4=0\). With \(x_4=3\): \(x_3=2\), \(x_2=-x_3+x_4=1\), \(x_1=-x_3-x_4=-5\). Relation \(-5\vec v_1+\vec v_2+2\vec v_3+3\vec v_4=\vec 0\). Check: \[${M(colM(V43(-2)))}${M([[-5], [1], [2], [3]])}=${M(mulv(colM(V43(-2)), [-5, 1, 2, 3]).map((x) => [x]))}\ ✓\]`],
    S`dependent for \(k=1\) (\(\vec v_3=\vec v_1+\vec v_2\)) and \(k=-2\) (\(-5\vec v_1+\vec v_2+2\vec v_3+3\vec v_4=\vec 0\)); independent otherwise`],
  qs: [
    q("hard", S`For which \(k\) is \(\{(1,2,0,1),\ (0,1,1,1),\ (1,k,k^2-4,k-1)\}\) dependent? Enter the sum of all such \(k\).`, num(1),
      "The first two are independent, so the set is dependent exactly when the third is a combination of them.", [S`\(a(1,2,0,1)+b(0,1,1,1)=(a,\ 2a+b,\ b,\ a+b)\): entry 1 gives \(a=1\), entry 2 gives \(b=k-2\).`,
        S`Entry 4: \(1+k-2=k-1\) ✓ always. Entry 3: \(k-2=k^2-4\Rightarrow k^2-k-2=(k-2)(k+1)=0\).`, S`\(k=2\) or \(k=-1\): sum 1.`], S`\(1\)`),
    q("hard", S`\(\vec w_1=(1,0,2,1)\), \(\vec w_2=(0,1,1,1)\), \(\vec w_3=(1,1,0,0)\) and \(\vec w_4=(5,2,3,1)\). Write \(\vec w_4=a\vec w_1+b\vec w_2+c\vec w_3\) and give \(c\).`, num(3),
      "Row reduce [w₁ w₂ w₃ | w₄].", [S`Equations: \(a+c=5\), \(b+c=2\), \(2a+b=3\), \(a+b=1\).`, S`Last two: \(a=2\), \(b=-1\); then \(c=3\). Check entry 2: \(-1+3=2\) ✓.`,
        S`So \(2\vec w_1-\vec w_2+3\vec w_3-\vec w_4=\vec 0\).`], S`\(3\)`),
    q("hard", S`\(\{\vec u,\vec v\}\) is independent and \(\{\vec u,\vec v,\vec w\}\) is dependent (all in \(\mathbb R^4\)). Must \(\vec w\) lie in \(\operatorname{Span}\{\vec u,\vec v\}\)?`, choice(["yes", "no"], 0),
      "Take a dependence relation and look at the coefficient of w.", [S`\(a\vec u+b\vec v+c\vec w=\vec 0\) with not all zero. If \(c=0\), then \(a\vec u+b\vec v=\vec 0\) forces \(a=b=0\): impossible.`,
        S`So \(c\ne0\) and \(\vec w=-\tfrac ac\vec u-\tfrac bc\vec v\).`], "yes"),
  ],
};

// ---------- 4.4 ----------
const E44 = [[2, 1, 0, 1], [1, 0, 0, 1], [1, 0, 0, 0], [0, 1, 0, 0], [0, 0, 1, 0], [0, 0, 0, 1]];
const I44 = info(colM(E44));
must(same(I44.piv, [0, 1, 2, 4]) && same(comb([1, -1, -1], [E44[0], E44[1], E44[2]]), E44[3]) && same(comb([1, -1], [E44[1], E44[2]]), E44[5]), "4.4a");
const X44 = (k) => [[1, 0, 1, 1], [0, 1, 1, k], [1, 1, k * k - 2, 1 + k]];
must([2, -2].every((k) => info(colM(X44(k))).rank === 2) && [0, 1, 3, -1].every((k) => info(colM(X44(k))).rank === 3), "4.4b");
export const H44 = { qs: [
  q("hard", S`Extend \(\{(2,1,0,1),(1,0,0,1)\}\) to a basis of \(\mathbb R^4\) by reducing \([\,\vec v_1\ \vec v_2\ \vec e_1\ \vec e_2\ \vec e_3\ \vec e_4\,]\) and keeping the pivot columns. Which standard vectors are added?`,
    choice(["e₁ and e₃", "e₃ and e₄", "e₁ and e₂", "e₂ and e₄"], 0),
    "The pivot columns of the 4 × 6 matrix, read left to right.", [S`Reduction gives pivots in columns 1, 2, 3, 5.`, S`Columns 3 and 5 are \(\vec e_1\) and \(\vec e_3\): basis \(\{(2,1,0,1),(1,0,0,1),\vec e_1,\vec e_3\}\). (\(\vec e_2=\vec v_1-\vec v_2-\vec e_1\) and \(\vec e_4=\vec v_2-\vec e_1\) are redundant.)`], S`\(\vec e_1\) and \(\vec e_3\)`),
  q("hard", S`For which \(k\) is \(\{(1,0,1,1),\ (0,1,1,k),\ (1,1,k^2-2,1+k)\}\) dependent? Enter the product of all such \(k\).`, num(-4),
    "The first two are independent; when is the third a combination of them?", [S`\(a(1,0,1,1)+b(0,1,1,k)\): entries 1, 2 give \(a=b=1\), i.e. \((1,1,2,1+k)\).`,
      S`Entry 4 always matches; entry 3 needs \(k^2-2=2\), so \(k=\pm2\). Product \(-4\).`], S`\(-4\)`),
  q("hard", S`Seven vectors in \(\mathbb R^5\) span a 4-dimensional subspace. How many free variables does \(c_1\vec v_1+\dots+c_7\vec v_7=\vec 0\) have?`, num(3),
    "Pivots = dimension of the span.", [S`The \(5\times7\) matrix has 4 pivots, so \(7-4=3\) free variables (three independent dependence relations).`], S`\(3\)`),
] };

// ---------- 4.5 ----------
const A45 = [[1, 2, 0, 1], [0, 1, 1, 1], [1, 1, -1, 0], [1, 0, 1, 0], [1, 5, 0, 3]];
const I45 = info(colM(A45));
must(same(I45.piv, [0, 1, 3]) && same(comb([1, -1], [A45[0], A45[1]]), A45[2]) && same(comb([2, 1, -1], [A45[0], A45[1], A45[3]]), A45[4]), "4.5 item");
const B45 = [[1, 0, 1, 2], [0, 1, 1, 0], [1, 1, 2, 2], [0, 0, 1, 1], [1, 2, 4, 3]];
const IB45 = info(colM(B45));
must(same(IB45.piv, [0, 1, 3]) && same(comb([1, 2, 1], [B45[0], B45[1], B45[3]]), B45[4]), "4.5 qs");
export const H45 = {
  item: ["Pruning five vectors of ℝ⁴ to a basis",
    S`Let \(\vec a_1=${vt(A45[0])}\), \(\vec a_2=${vt(A45[1])}\), \(\vec a_3=${vt(A45[2])}\), \(\vec a_4=${vt(A45[3])}\), \(\vec a_5=${vt(A45[4])}\) and \(W=\operatorname{Span}\{\vec a_1,\dots,\vec a_5\}\). Find a basis of \(W\) chosen from the \(\vec a_j\), its dimension, and every redundant vector as a combination of the basis.`,
    [...red(colM(A45), S`Put the five vectors in the columns of a matrix and row reduce`),
      S`Pivots in columns ${I45.piv.map((j) => j + 1).join(", ")}. Row operations keep every column relation, so the same columns <em>of the original matrix</em> are independent and span \(W\): basis \(\{\vec a_1,\vec a_2,\vec a_4\}\), \(\dim W=3\) (so \(W\ne\mathbb R^4\)).`,
      S`Read the relations from the RREF: column 3 is \((1,-1,0,0)\), so \(\vec a_3=\vec a_1-\vec a_2\); column 5 is \((2,1,-1,0)\), so \(\vec a_5=2\vec a_1+\vec a_2-\vec a_4\).`,
      S`Check: \(\vec a_1-\vec a_2=(1,1,-1,0)=\vec a_3\) ✓, and \[${M(colM([A45[0], A45[1], A45[3]]))}${M([[2], [1], [-1]])}=${M(comb([2, 1, -1], [A45[0], A45[1], A45[3]]).map((x) => [x]))}=\vec a_5\ ✓\]`],
    S`basis \(\{\vec a_1,\vec a_2,\vec a_4\}\), \(\dim W=3\); \(\vec a_3=\vec a_1-\vec a_2\), \(\vec a_5=2\vec a_1+\vec a_2-\vec a_4\)`,
    matSvg(I45.R, I45.piv.map((c, i) => [i, c]), false)],
  qs: [
    q("hard", S`How many of \(\vec b_1=(1,0,1,2)\), \(\vec b_2=(0,1,1,0)\), \(\vec b_3=(1,1,2,2)\), \(\vec b_4=(0,0,1,1)\), \(\vec b_5=(1,2,4,3)\) are redundant (non-pivot columns)?`, num(2),
      "Reduce the 4 × 5 matrix with these columns.", [S`Pivots in columns 1, 2, 4; columns 3 and 5 are free.`, S`\(\vec b_3=\vec b_1+\vec b_2\) and \(\vec b_5=\vec b_1+2\vec b_2+\vec b_4\): 2 redundant vectors.`], S`\(2\)`),
    q("hard", S`For the same vectors, \(\vec b_5=\vec b_1+c\,\vec b_2+\vec b_4\). Find \(c\).`, num(2),
      "Compare entry 2.", [S`Entry 2: \(0+c+0=2\), so \(c=2\).`, S`Check: \((1,0,1,2)+(0,2,2,0)+(0,0,1,1)=(1,2,4,3)\) ✓.`], S`\(2\)`),
    q("hard", S`For the same vectors, which subset is a basis of \(\operatorname{Span}\{\vec b_1,\dots,\vec b_5\}\)?`, choice(["{b₁, b₂, b₄}", "{b₁, b₂, b₃}", "{b₃, b₅}", "{b₁, b₂, b₃, b₄}"], 0),
      "Pivot columns of the original matrix.", [S`Pivots in columns 1, 2, 4 give \(\{\vec b_1,\vec b_2,\vec b_4\}\).`, S`\(\{\vec b_1,\vec b_2,\vec b_3\}\) is dependent; \(\{\vec b_3,\vec b_5\}\) has only 2 vectors but the span has dimension 3; four vectors here are dependent.`], S`\(\{\vec b_1,\vec b_2,\vec b_4\}\)`),
  ],
};

// ---------- 4.6 ----------
const F46 = (k) => [[1, 1, 0, 2], [0, 1, k, 1], [1, 0, 1, k], [2, 1, 1, 3]];
must([-3, -1, 0, 1, 2, 3].every((k) => det(colM(F46(k))) === 1 - k * k), "4.6a");
const C46 = [[1, 0, 0, 1], [0, 1, 0, 1], [1, 1, 0, 2], [0, 0, 1, 1], [1, 0, 1, 0]];
must(same(info(colM(C46)).piv, [0, 1, 3, 4]), "4.6b");
const G46 = [[1, 2, 0, 1], [2, 4, 1, 3], [0, 0, 1, 1], [3, 6, 1, 4]];
must(info(colM(G46)).rank === 2, "4.6c");
export const H46 = { qs: [
  q("hard", S`Find every \(k\) for which \(\{(1,1,0,2),(0,1,k,1),(1,0,1,k),(2,1,1,3)\}\) is NOT a basis of \(\mathbb R^4\). Enter the product of all such \(k\).`, num(-1),
    "Four vectors in ℝ⁴ form a basis exactly when the matrix with these columns has 4 pivots (nonzero determinant).", [S`Reducing (or expanding) gives \(\det=1-k^2\).`, S`Not a basis when \(k^2=1\): \(k=\pm1\). Product \(-1\).`], S`\(-1\)`),
  q("hard", S`The vectors \((1,0,0,1)\), \((0,1,0,1)\), \((1,1,0,2)\), \((0,0,1,1)\), \((1,0,1,0)\) span \(\mathbb R^4\). Which one (give its position, 1–5) must be removed to leave a basis?`, num(3),
    "Pivot columns of the 4 × 5 matrix.", [S`Reduction gives pivots in columns 1, 2, 4, 5.`, S`Vector 3 \(=\) vector 1 \(+\) vector 2 is redundant; the other four are a basis.`], S`\(3\)`),
  q("hard", S`After pruning \(\{(1,2,0,1),(2,4,1,3),(0,0,1,1),(3,6,1,4)\}\) to an independent set, how many vectors must be added to reach a basis of \(\mathbb R^4\)?`, num(2),
    "Find the dimension of the span first.", [S`\((2,4,1,3)=2(1,2,0,1)+(0,0,1,1)\) and \((3,6,1,4)=(1,2,0,1)+(2,4,1,3)\).`, S`The span has dimension 2, so \(4-2=2\) vectors must be added.`], S`\(2\)`),
] };

// ---------- 4.7 ----------
const B47 = [[1, 1, 0, 0], [0, 1, 1, 0], [0, 0, 1, 1], [0, 0, 0, 1]];
must(same(coords(B47, [2, 5, 4, 1]), [2, 3, 1, 0]) && same(comb([1, -1, 2, 3], B47), [1, 0, 1, 5]), "4.7ab");
const Bb = [[1, 1, 0], [0, 1, 1], [1, 0, 1]], Cc = [[1, 0, 0], [1, 1, 0], [1, 1, 1]];
const x47 = comb([1, 2, -1], Bb);
must(same(x47, [0, 3, 1]) && same(coords(Cc, x47), [-3, 2, 1]), "4.7c");
export const H47 = { qs: [
  q("hard", S`\(\mathcal B=\{(1,1,0,0),(0,1,1,0),(0,0,1,1),(0,0,0,1)\}\). Find \([(2,5,4,1)]_{\mathcal B}\).`, vec(2, 3, 1, 0),
    "The system is triangular: solve from the top.", [S`\(c_1=2\); \(c_1+c_2=5\Rightarrow c_2=3\); \(c_2+c_3=4\Rightarrow c_3=1\); \(c_3+c_4=1\Rightarrow c_4=0\).`, S`Check: \(2(1,1,0,0)+3(0,1,1,0)+(0,0,1,1)=(2,5,4,1)\) ✓.`], S`\((2,3,1,0)\)`),
  q("hard", S`Same \(\mathcal B\). If \([\vec y]_{\mathcal B}=(1,-1,2,3)\), find \(\vec y\).`, vec(1, 0, 1, 5),
    "Multiply the basis matrix by the coordinate vector.", [S`\(\vec y=(1,1,0,0)-(0,1,1,0)+2(0,0,1,1)+3(0,0,0,1)=(1,0,1,5)\).`], S`\((1,0,1,5)\)`),
  q("hard", S`\(\mathcal B=\{(1,1,0),(0,1,1),(1,0,1)\}\), \(\mathcal C=\{(1,0,0),(1,1,0),(1,1,1)\}\). If \([\vec x]_{\mathcal B}=(1,2,-1)\), find \([\vec x]_{\mathcal C}\).`, vec(-3, 2, 1),
    "Go through the standard coordinates.", [S`\(\vec x=(1,1,0)+2(0,1,1)-(1,0,1)=(0,3,1)\).`, S`\(c_1+c_2+c_3=0\), \(c_2+c_3=3\), \(c_3=1\): \(c_2=2\), \(c_1=-3\).`, S`Check: \(-3(1,0,0)+2(1,1,0)+(1,1,1)=(0,3,1)\) ✓.`], S`\((-3,2,1)\)`),
] };
