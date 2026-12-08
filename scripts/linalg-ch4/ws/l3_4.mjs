// LINALG1 chapter 4 worksheets — exam-level Level 3 problems with full matrix-form solutions (2026-12 upgrade).
// Two per topic replace two older Level 3 problems: 4–5 vectors in ℝ⁴, parameters (the condition read off the zero
// rows of [v₁ v₂ v₃ | v₄(k)]), dependence relations from the RREF, pruning to a basis, coordinates and change of
// basis. symSteps() carries a symbolic last column (in k or in b₁…b₄) through the same row operations, so every
// displayed matrix is computed. The data appear nowhere else in the course.
import { S } from "./wkit.mjs";
import { am, steps, autoPlan } from "../bank/la.mjs";
import { matSvg } from "./fig2.mjs";
import { svgT } from "./figT.mjs";
import { M, vt, T, info, red, coords, mulv } from "../xk4.mjs";

const must = (ok, msg) => { if (!ok) throw new Error(`l3_4: ${msg}`); };
const same = (a, b) => a.length === b.length && a.every((x, i) => Math.abs(x - b[i]) < 1e-9);
const comb = (cs, vs) => vs[0].map((_, i) => vs.reduce((s, u, k) => s + cs[k] * u[i], 0));
const colM = (vs) => T(vs);
const det = (m) => (m.length === 1 ? m[0][0] : m[0].reduce((s, a, j) => s + (j % 2 ? -1 : 1) * a * det(m.slice(1).map((r) => r.filter((_, c) => c !== j))), 0));
const L3 = (q, ans, sol, fig) => ({ level: 3, space: 7, q, ans, sol, fig });
const cv = (x) => M(x.map((t) => [t]));

// ---- a symbolic last column: a map term → coefficient, carried through the numeric row operations ----
const KT = ["k^3", "k^2", "k", ""], BT = ["b_1", "b_2", "b_3", "b_4"];
const fmt = (t, order) => {
  let s = "";
  for (const name of order) {
    const c = t[name] ?? 0; if (Math.abs(c) < 1e-12) continue;
    const a = Math.abs(c), mag = name === "" ? String(a) : a === 1 ? "" : String(a);
    s += (s ? (c < 0 ? "-" : "+") : c < 0 ? "-" : "") + mag + name;
  }
  return s || "0";
};
const addT = (a, b, f) => { const o = { ...a }; for (const [n, c] of Object.entries(b)) o[n] = (o[n] ?? 0) + f * c; return o; };
const scT = (a, f) => Object.fromEntries(Object.entries(a).map(([n, c]) => [n, c * f]));
const pf = (s) => { const [n, d] = String(s).split("/"); return +n / (d ? +d : 1); };
function symSteps(A, col, order, intro) {
  const plan = autoPlan(A.map((r) => [...r, 0]), { cols: A[0].length });
  const m = A.map((r, i) => ({ a: [...r], t: { ...col[i] } }));
  const show = () => am(m.map((r) => [...r.a.map((x) => (Number.isInteger(x) ? x : (() => { throw new Error("fraction"); })())), fmt(r.t, order)]), true);
  const out = [`${intro}: \\[${show()}\\]`];
  for (const [why, ops] of plan) {
    const labels = [];
    for (const op of ops) {
      let t;
      if ((t = op.match(/^R(\d)<->R(\d)$/))) { const [i, j] = [t[1] - 1, t[2] - 1]; [m[i], m[j]] = [m[j], m[i]]; labels.push(`R_${t[1]}\\leftrightarrow R_${t[2]}`); }
      else if ((t = op.match(/^R(\d)\*(-?\d+(?:\/\d+)?)$/))) { const i = t[1] - 1, c = pf(t[2]); m[i] = { a: m[i].a.map((x) => x * c), t: scT(m[i].t, c) }; labels.push(`R_${t[1]}\\to ${c === -1 ? "-" : c}R_${t[1]}`); }
      else if ((t = op.match(/^R(\d)([+-])(\d+(?:\/\d+)?)?R(\d)$/))) { const i = t[1] - 1, j = t[4] - 1, c = (t[2] === "-" ? -1 : 1) * pf(t[3] ?? "1"); m[i] = { a: m[i].a.map((x, k) => x + c * m[j].a[k]), t: addT(m[i].t, m[j].t, c) }; labels.push(`R_${t[1]}\\to R_${t[1]}${t[2]}${t[3] && t[3] !== "1" ? t[3] : ""}R_${t[4]}`); }
      else throw new Error(op);
    }
    out.push(`${why} Operation${labels.length > 1 ? "s" : ""}: \\(${labels.join(",\\quad ")}\\). \\[\\longrightarrow\\ ${show()}\\]`);
  }
  return { steps: out, rows: m };
}
const kcol = (vec) => vec.map((p) => (typeof p === "number" ? { "": p } : p)); // entries: number or {k^2:1, k:-1, "":2}
const bcol = () => BT.map((b) => ({ [b]: 1 }));
const evalK = (t, k) => Object.entries(t).reduce((s, [n, c]) => s + c * ({ "k^3": k ** 3, "k^2": k * k, k, "": 1 })[n], 0);

// ================= 4.1 =================
const U1 = [[1, 0, 1, -1], [0, 1, 1, 2], [1, 1, 2, 1]];
const s41 = symSteps(colM(U1), bcol(), BT, S`Put \(\vec u_1,\vec u_2,\vec u_3\) in the columns and \(\vec b\) after the bar`);
const z41 = s41.rows.filter((r) => r.a.every((x) => x === 0)).map((r) => fmt(r.t, BT));
must(z41.length === 2, "4.1 rank");
must(same(comb([3, 1, 0], U1), [3, 1, 4, -1]) && [2, -3].every((h) => h + h * h === 6), "4.1a");
const P1 = [[1, 1, 0, 1], [0, 1, 1, 0]], Q1 = [[1, 2, 1, 1], [1, 0, -1, 1]];
must(same(comb([1, 1], P1), Q1[0]) && same(comb([1, -1], P1), Q1[1]) && same(comb([0.5, 0.5], Q1), P1[0]) && same(comb([0.5, -0.5], Q1), P1[1]), "4.1b");

// ================= 4.2 =================
const V2 = (k) => [[1, k, 2, 2], [1, -1, 1, 0], [2, 0, -1, 1], [1, 2, k, 2]];
must([-5, -4, 0, 1, 2, 3].every((k) => det(colM(V2(k))) === k * k + 2 * k - 8), "4.2a det");
// the hand reduction, checked entry by entry at several k
const hand42 = (k) => [[1, 1, 2, 1], [0, -1, -5, k - 2], [0, 0, 7, 4 - 2 * k], [0, 0, 0, -(k - 2) * (k + 4)]];
must([-3, 0, 1, 5].every((k) => Math.abs(det(hand42(k)) - 7 * det(colM(V2(k)))) < 1e-9), "4.2a hand");
const I42 = info(colM(V2(2)));
must(I42.rank === 3 && I42.nul.length === 1, "4.2a k=2");
const rel42 = I42.nul[0];
must(same(rel42, [-1, 0, 0, 1]), "4.2a v4 = v1");
must(rel42.every(Number.isInteger) && same(mulv(colM(V2(2)), rel42), [0, 0, 0, 0]), "4.2a rel");
const e42 = [0, 1, 2, 3].find((j) => info(colM([...V2(2), [0, 1, 2, 3].map((i) => (i === j ? 1 : 0))])).rank === 4);
const G2 = [[2, 1, 1, 0], [1, 0, 1, 1], [3, 1, 2, 1], [0, 1, -1, -2], [1, 1, 0, 1]];
const IG2 = info(colM(G2));
must(same(IG2.piv, [0, 1, 4]) && same(comb([1, 1], [G2[0], G2[1]]), G2[2]) && same(comb([1, -2], [G2[0], G2[1]]), G2[3]), "4.2b");
const s42 = symSteps(colM([G2[0], G2[1], G2[4]]), bcol(), BT, S`To describe the span, reduce \([\,\vec g_1\ \vec g_2\ \vec g_5\mid\vec b\,]\)`);
const z42 = s42.rows.filter((r) => r.a.every((x) => x === 0)).map((r) => fmt(r.t, BT));
must(z42.length === 1, "4.2b eq");

// ================= 4.3 =================
const V3 = [[1, 1, 0, 2], [1, 2, 1, 1], [0, 1, 1, 0]];
const v43 = (k) => [k, k * k, 2, 1];
const s43 = symSteps(colM(V3), kcol([{ k: 1 }, { "k^2": 1 }, 2, 1]), KT, S`Put \(\vec v_1,\vec v_2,\vec v_3\) in the columns and \(\vec v_4\) after the bar`);
const z43 = s43.rows.filter((r) => r.a.every((x) => x === 0));
must(z43.length === 1 && [2, -1].every((k) => Math.abs(evalK(z43[0].t, k)) < 1e-9) && Math.abs(evalK(z43[0].t, 0)) > 0, "4.3a cond");
must(same(comb([-1, 3, -1], V3), v43(2)) && same(comb([2, -3, 5], V3), v43(-1)), "4.3a rel");
const C3a = [[1, 0, 1], [1, 1, 0], [0, 1, 1]], C3b = [[1, 0, -1], [-1, 1, 0], [0, -1, 1]];
must(info(C3a).rank === 3 && info(C3b).rank === 2, "4.3b");

// ================= 4.4 =================
const X4 = [[1, 3, 0, 2], [0, 1, 2, 1]];
const E4 = [...X4, [1, 0, 0, 0], [0, 1, 0, 0], [0, 0, 1, 0], [0, 0, 0, 1]];
const I44 = info(colM(E4));
must(I44.rank === 4, "4.4a");
const add44 = I44.piv.filter((j) => j >= 2).map((j) => j - 1); // e-indices
const W4 = [[1, 1, 1, 1], [1, 2, 3, 4]];
const s44 = symSteps(colM(W4), kcol([1, { k: 1 }, { "k^2": 1 }, { "k^3": 1 }]), KT, S`Put \(\vec v_1,\vec v_2\) in the columns and \(\vec v_3\) after the bar`);
const z44 = s44.rows.filter((r) => r.a.every((x) => x === 0));
must(z44.length === 2 && [1].every((k) => z44.every((r) => Math.abs(evalK(r.t, k)) < 1e-9)) && Math.abs(evalK(z44[0].t, -2)) + Math.abs(evalK(z44[1].t, -2)) > 0 && Math.abs(evalK(z44[1].t, -2)) < 1e-9, "4.4b");

// ================= 4.5 =================
const P5 = [[2, 1, 0, 1], [1, 1, 1, 0], [4, 3, 2, 1], [0, 1, 0, 1], [1, 2, -1, 3]];
const I45 = info(colM(P5));
must(same(I45.piv, [0, 1, 3]) && same(comb([1, 2], [P5[0], P5[1]]), P5[2]) && same(comb([1, -1, 2], [P5[0], P5[1], P5[3]]), P5[4]), "4.5a");
must(same(coords([P5[0], P5[1], P5[3]], [2, 1, 2, -1]), [0, 2, -1]), "4.5a mem");
const R5 = [[1, 2, 0, -1], [0, 1, -1, 1]];
const s45 = symSteps(colM(R5), kcol([1, 3, { "k^2": 1, "": -5 }, 0]), KT, S`Put \(\vec r_1,\vec r_2\) in the columns and \(\vec r_3\) after the bar (write \(k\) for \(h\))`);
const z45 = s45.rows.filter((r) => r.a.every((x) => x === 0));
must(z45.length === 2 && [2, -2].every((h) => z45.every((r) => Math.abs(evalK(r.t, h)) < 1e-9)), "4.5b");
must(same(comb([1, 1], R5), [1, 3, -1, 0]), "4.5b rel");
const E5 = [...R5, [1, 0, 0, 0], [0, 1, 0, 0], [0, 0, 1, 0], [0, 0, 0, 1]], I5e = info(colM(E5));
const add45 = I5e.piv.filter((j) => j >= 2).map((j) => j - 1);

// ================= 4.6 =================
const V6 = [[1, 2, 0, 0], [0, 1, 1, 0], [0, 0, 1, 2]];
const s46 = symSteps(colM(V6), kcol([{ k: 1 }, { "k^2": 1 }, 4, 2]), KT, S`Put \(\vec v_1,\vec v_2,\vec v_3\) in the columns and \(\vec v_4\) after the bar`);
const z46 = s46.rows.filter((r) => r.a.every((x) => x === 0));
must(z46.length === 1 && [3, -1].every((k) => Math.abs(evalK(z46[0].t, k)) < 1e-9), "4.6a");
const B60 = [...V6, [0, 0, 4, 2]];
const c60 = coords(B60, [1, 3, 6, 4]);
must(same(c60, [1, 1, 1, 1]), "4.6a coords");
const k3 = coords(V6, [3, 9, 4, 2]);
must(same(k3, [3, 3, 1]), "4.6a k=3 rel");
const BB = [[1, 1, 0, 0], [1, -1, 0, 0], [0, 0, 1, 1], [0, 0, 1, -1]];
must(same(coords(BB, [4, 2, 3, -1]), [3, 1, 1, 2]), "4.6b");

// ================= 4.7 =================
const B7 = [[1, 0, 1, 1], [0, 1, 1, 0], [1, 1, 0, 1], [0, 0, 1, 1]];
must(info(colM(B7)).rank === 4, "4.7a basis");
const x7 = comb([2, -1, 1, 3], B7);
must(same(coords(B7, x7), [2, -1, 1, 3]), "4.7a");
const aug7 = colM(B7).map((r, i) => [...r, x7[i]]);
const st7 = steps(aug7, autoPlan(aug7, { cols: 4 }), { intro: S`Reduce \([\,\vec b_1\ \vec b_2\ \vec b_3\ \vec b_4\mid\vec x\,]\)` }).steps;
const Bc = [[1, 0, 1], [1, 1, 0], [0, 1, 2]], Cc = [[1, 1, 0], [0, 1, 1], [1, 0, 0]];
const aug7b = colM(Cc).map((r, i) => [...r, ...colM(Bc)[i]]);
const st7b = steps(aug7b, autoPlan(aug7b, { cols: 3 }), { intro: S`Reduce \([\,C\mid B\,]\) (the \(\mathcal C\) vectors, then the \(\mathcal B\) vectors, as columns)` }).steps.map((s) => s.split("{ccccc|c}").join("{ccc|ccc}"));
const P7 = Bc.map((b) => coords(Cc, b)); // columns [b_j]_C
const Pm = T(P7);
const xB = [2, -1, 1], xC = mulv(Pm, xB), xStd = comb(xB, Bc);
must(same(coords(Cc, xStd), xC) && Pm.flat().every(Number.isInteger), "4.7b");

export const L3P = {
  "4.1": [
    L3(S`Let \(\vec u_1=${vt(U1[0])}\), \(\vec u_2=${vt(U1[1])}\), \(\vec u_3=${vt(U1[2])}\) and \(W=\operatorname{Span}\{\vec u_1,\vec u_2,\vec u_3\}\).
(a) By reducing \([\,\vec u_1\ \vec u_2\ \vec u_3\mid\vec b\,]\), find the conditions on \(\vec b=(b_1,b_2,b_3,b_4)\) for \(\vec b\in W\).
(b) Is \((3,1,4,-1)\) in \(W\)? If so, write it as a combination.
(c) Find every \(h\) for which \((h,\ h^2,\ 6,\ 2h^2-h)\in W\).`,
      S`(a) \(${z41[0]}=0\) and \(${z41[1]}=0\); (b) yes: \(3\vec u_1+\vec u_2\); (c) \(h=2\) or \(h=-3\)`,
      [...s41.steps,
        S`(a) The rows of zeros on the left need zeros on the right: \(${z41[0]}=0\) and \(${z41[1]}=0\), i.e. \(b_3=b_1+b_2\) and \(b_4=2b_2-b_1\). Column 3 has no pivot: \(\vec u_3=\vec u_1+\vec u_2\), so \(W\) is only 2-dimensional.`,
        S`(b) \(4=3+1\) ✓ and \(-1=2(1)-3\) ✓, so it is in \(W\). With \(c_3=0\): \(c_1=3\), \(c_2=1\). Check: \(3${vt(U1[0])}+${vt(U1[1])}=(3,1,4,-1)\) ✓.`,
        S`(c) \(b_3=b_1+b_2\): \(6=h+h^2\Rightarrow(h-2)(h+3)=0\). \(b_4=2b_2-b_1\): \(2h^2-h=2h^2-h\), always. So \(h=2\) or \(h=-3\).`]),
    L3(S`Show that \(\operatorname{Span}\{\vec a,\vec b\}=\operatorname{Span}\{\vec p,\vec q\}\) for \(\vec a=(1,1,0,1)\), \(\vec b=(0,1,1,0)\), \(\vec p=(1,2,1,1)\), \(\vec q=(1,0,-1,1)\).
(a) Write \(\vec p\) and \(\vec q\) as combinations of \(\vec a,\vec b\).
(b) Write \(\vec a\) and \(\vec b\) as combinations of \(\vec p,\vec q\).
(c) Explain why (a) and (b) prove the two spans are equal.`,
      S`(a) \(\vec p=\vec a+\vec b\), \(\vec q=\vec a-\vec b\); (b) \(\vec a=\tfrac12(\vec p+\vec q)\), \(\vec b=\tfrac12(\vec p-\vec q)\)`,
      [S`(a) \(c_1\vec a+c_2\vec b=(c_1,\ c_1+c_2,\ c_2,\ c_1)\). For \(\vec p\): \(c_1=1\), \(c_2=1\); check \(1+1=2\) ✓. For \(\vec q\): \(c_1=1\), \(c_2=-1\); check \(1-1=0\) ✓.`,
        S`In matrix form: \[${M(colM(P1))}${cv([1, 1])}=${cv(Q1[0])},\qquad ${M(colM(P1))}${cv([1, -1])}=${cv(Q1[1])}.\]`,
        S`(b) Add and subtract: \(\vec p+\vec q=2\vec a\) and \(\vec p-\vec q=2\vec b\), so \(\vec a=\tfrac12(\vec p+\vec q)=\tfrac12(2,2,0,2)\) ✓ and \(\vec b=\tfrac12(\vec p-\vec q)=\tfrac12(0,2,2,0)\) ✓.`,
        S`(c) By (a), every combination of \(\vec p,\vec q\) is a combination of \(\vec a,\vec b\): \(\operatorname{Span}\{\vec p,\vec q\}\subseteq\operatorname{Span}\{\vec a,\vec b\}\). By (b) the reverse inclusion holds. So the spans are equal.`]),
  ],
  "4.2": [
    L3(S`\(\vec v_1=(1,k,2,2)\), \(\vec v_2=(1,-1,1,0)\), \(\vec v_3=(2,0,-1,1)\), \(\vec v_4=(1,2,k,2)\).
(a) Row reduce \(A=[\,\vec v_1\ \vec v_2\ \vec v_3\ \vec v_4\,]\) and find every \(k\) for which the vectors span \(\mathbb R^4\).
(b) For \(k=2\), find a dependence relation.
(c) For \(k=2\), give a standard vector \(\vec e_j\) that is not in the span.`,
      S`(a) all \(k\) except \(k=2\) and \(k=-4\); (b) \(\vec v_4-\vec v_1=\vec 0\) (at \(k=2\), \(\vec v_4=\vec v_1\)); (c) \(\vec e_${e42 + 1}\)`,
      [S`\[A=${M(colM(V2("k")))}\] \(R_2\to R_2-kR_1\), \(R_3\to R_3-2R_1\), \(R_4\to R_4-2R_1\): \[${M([[1, 1, 2, 1], [0, "-1-k", "-2k", "2-k"], [0, -1, -5, "k-2"], [0, -2, -3, 0]])}\]`,
        S`\(R_2\leftrightarrow R_3\) (a pivot without \(k\)), then \(R_3\to R_3-(1+k)R_2\), \(R_4\to R_4-2R_2\): \[${M([[1, 1, 2, 1], [0, -1, -5, "k-2"], [0, 0, "3k+5", "4-k^2"], [0, 0, 7, "4-2k"]])}\]`,
        S`\(R_3\leftrightarrow R_4\), then \(R_4\to7R_4-(3k+5)R_3\): last entry \(7(4-k^2)-(3k+5)(4-2k)=-k^2-2k+8\): \[${M([[1, 1, 2, 1], [0, -1, -5, "k-2"], [0, 0, 7, "4-2k"], [0, 0, 0, "-(k-2)(k+4)"]])}\]`,
        S`(a) Four pivots, so the columns span \(\mathbb R^4\), exactly when \((k-2)(k+4)\ne0\): every \(k\) except \(2\) and \(-4\).`,
        S`(b) \(k=2\): the last row is zero and \(x_4\) is free. With \(x_4=1\), back-substitution gives \(\vec c=${vt(rel42)}\). Check: \[${M(colM(V2(2)))}${cv(rel42)}=${cv(mulv(colM(V2(2)), rel42))}\ ✓\] So \(\vec v_4-\vec v_1=\vec 0\): at \(k=2\) the first and last vectors coincide, both \((1,2,2,2)\).`,
        S`(c) The span is 3-dimensional. Adding \(\vec e_${e42 + 1}\) as a fifth column gives 4 pivots, so \(\vec e_${e42 + 1}\) is not in the span.`],
      svgT(matSvg(I42.R, I42.piv.map((c, i) => [i, c]), false), 4.6)),
    L3(S`\(\vec g_1=${vt(G2[0])}\), \(\vec g_2=${vt(G2[1])}\), \(\vec g_3=${vt(G2[2])}\), \(\vec g_4=${vt(G2[3])}\), \(\vec g_5=${vt(G2[4])}\).
(a) Do these five vectors span \(\mathbb R^4\)? Reduce the matrix with these columns.
(b) Write each redundant vector as a combination of the pivot-column vectors.
(c) Find a single equation that describes the span.`,
      S`(a) no: 3 pivots; (b) \(\vec g_3=\vec g_1+\vec g_2\), \(\vec g_4=\vec g_1-2\vec g_2\); (c) \(${z42[0]}=0\)`,
      [...red(colM(G2), S`(a) Put the five vectors in the columns and row reduce`),
        S`Pivots in columns 1, 2, 5 only: 3 pivots, so no pivot in row 4 and the vectors do NOT span \(\mathbb R^4\).`,
        S`(b) RREF column 3 is \((1,1,0,0)\): \(\vec g_3=\vec g_1+\vec g_2\). Column 4 is \((1,-2,0,0)\): \(\vec g_4=\vec g_1-2\vec g_2\). Check: \(${vt(G2[0])}-2${vt(G2[1])}=${vt(G2[3])}\) ✓.`,
        ...s42.steps,
        S`(c) The zero row needs \(${z42[0]}=0\): that is the equation of the span (a 3-dimensional subspace of \(\mathbb R^4\)). Check with \(\vec g_5\): put \(\vec b=${vt(G2[4])}\): ${(() => { const r = s42.rows.find((x) => x.a.every((y) => y === 0)).t; const v = BT.reduce((s, b, i) => s + (r[b] ?? 0) * G2[4][i], 0); must(v === 0, "4.2b check"); return S`\(0\)`; })()} ✓.`],
      svgT(matSvg(IG2.R, IG2.piv.map((c, i) => [i, c]), false), 4.6)),
  ],
  "4.3": [
    L3(S`\(\vec v_1=${vt(V3[0])}\), \(\vec v_2=${vt(V3[1])}\), \(\vec v_3=${vt(V3[2])}\), \(\vec v_4=(k,\ k^2,\ 2,\ 1)\).
(a) Reduce \([\,\vec v_1\ \vec v_2\ \vec v_3\mid\vec v_4\,]\) and find every \(k\) for which \(\{\vec v_1,\vec v_2,\vec v_3,\vec v_4\}\) is dependent.
(b) For each such \(k\), write \(\vec v_4\) as a combination of \(\vec v_1,\vec v_2,\vec v_3\) and check it.`,
      S`(a) \(k=2\) or \(k=-1\); (b) \(k=2\): \(\vec v_4=-\vec v_1+3\vec v_2-\vec v_3\); \(k=-1\): \(\vec v_4=2\vec v_1-3\vec v_2+5\vec v_3\)`,
      [...s43.steps,
        S`(a) Three pivots on the left, so \(\vec v_1,\vec v_2,\vec v_3\) are independent; the set is dependent exactly when \(\vec v_4\) is a combination of them, i.e. when the zero row has a zero on the right: \(${fmt(z43[0].t, KT)}=0\), so \((k-2)(k+1)=0\).`,
        S`(b) \(k=2\): the right column becomes \(${vt(s43.rows.slice(0, 3).map((r) => evalK(r.t, 2)))}\): \(\vec v_4=-\vec v_1+3\vec v_2-\vec v_3\). Check: \[${M(colM(V3))}${cv([-1, 3, -1])}=${cv(v43(2))}\ ✓\]`,
        S`\(k=-1\): right column \(${vt(s43.rows.slice(0, 3).map((r) => evalK(r.t, -1)))}\): \(\vec v_4=2\vec v_1-3\vec v_2+5\vec v_3\). Check: \[${M(colM(V3))}${cv([2, -3, 5])}=${cv(v43(-1))}\ ✓\]`]),
    L3(S`\(\{\vec u,\vec v,\vec w\}\) is an independent set in \(\mathbb R^4\).
(a) Is \(\{\vec u+\vec v,\ \vec v+\vec w,\ \vec w+\vec u\}\) independent?
(b) Is \(\{\vec u-\vec v,\ \vec v-\vec w,\ \vec w-\vec u\}\) independent? If not, give a dependence relation.`,
      S`(a) yes; (b) no: \((\vec u-\vec v)+(\vec v-\vec w)+(\vec w-\vec u)=\vec 0\)`,
      [S`(a) Suppose \(a(\vec u+\vec v)+b(\vec v+\vec w)+c(\vec w+\vec u)=\vec 0\). Regroup: \((a+c)\vec u+(a+b)\vec v+(b+c)\vec w=\vec 0\). Since \(\vec u,\vec v,\vec w\) are independent, every coefficient is 0: a homogeneous system in \(a,b,c\).`,
        ...red(C3a, S`Its coefficient matrix (rows: the \(\vec u\), \(\vec v\), \(\vec w\) coefficients)`),
        S`Three pivots: only \(a=b=c=0\). The new set is independent.`,
        S`(b) The same method gives \((a-c)\vec u+(-a+b)\vec v+(-b+c)\vec w=\vec 0\).`,
        ...red(C3b, S`Coefficient matrix`),
        S`Only 2 pivots: \(c\) is free. With \(c=1\): \(a=1\), \(b=1\). So \((\vec u-\vec v)+(\vec v-\vec w)+(\vec w-\vec u)=\vec 0\) — dependent (the three differences add to \(\vec 0\)).`]),
  ],
  "4.4": [
    L3(S`Extend \(\{\vec x_1,\vec x_2\}=\{${vt(X4[0])},\ ${vt(X4[1])}\}\) to a basis of \(\mathbb R^4\).
(a) Reduce \([\,\vec x_1\ \vec x_2\ \vec e_1\ \vec e_2\ \vec e_3\ \vec e_4\,]\).
(b) Read off which standard vectors to add, and explain why the result is a basis.`,
      S`add \(\vec e_${add44[0]}\) and \(\vec e_${add44[1]}\)`,
      [...red(colM(E4), S`(a) Put \(\vec x_1,\vec x_2,\vec e_1,\dots,\vec e_4\) in the columns and row reduce`),
        S`(b) Pivots in columns ${I44.piv.map((j) => j + 1).join(", ")}. The pivot columns of the original matrix are independent and span the same space as all six columns, which is \(\mathbb R^4\) (the \(\vec e_j\) are there). So \(\{\vec x_1,\vec x_2,\vec e_${add44[0]},\vec e_${add44[1]}\}\) is a basis: 4 independent vectors in \(\mathbb R^4\). Columns 1 and 2 come first, so \(\vec x_1,\vec x_2\) are kept.`]),
    L3(S`\(\vec v_1=(1,1,1,1)\), \(\vec v_2=(1,2,3,4)\), \(\vec v_3=(1,k,k^2,k^3)\).
(a) Reduce \([\,\vec v_1\ \vec v_2\mid\vec v_3\,]\) and find every \(k\) for which \(\{\vec v_1,\vec v_2,\vec v_3\}\) is dependent.
(b) One of the two conditions alone also allows \(k=-2\). Explain why \(k=-2\) still gives an independent set.`,
      S`(a) only \(k=1\) (then \(\vec v_3=\vec v_1\)); (b) at \(k=-2\) the other zero row has a nonzero right side`,
      [...s44.steps,
        S`(a) Two zero rows: dependence needs BOTH right sides to vanish: \(${fmt(z44[0].t, KT)}=0\) and \(${fmt(z44[1].t, KT)}=0\).`,
        S`The first is \((k-1)^2=0\) (up to a constant), the second factors as \((k-1)^2(k+2)=0\). Both hold only for \(k=1\), where \(\vec v_3=(1,1,1,1)=\vec v_1\).`,
        S`(b) \(k=-2\) makes the second right side 0 but the first equals \(${evalK(z44[0].t, -2)}\ne0\): \(\vec v_3=(1,-2,4,-8)\) is not a combination of \(\vec v_1,\vec v_2\), so the set is independent.`]),
  ],
  "4.5": [
    L3(S`\(\vec p_1=${vt(P5[0])}\), \(\vec p_2=${vt(P5[1])}\), \(\vec p_3=${vt(P5[2])}\), \(\vec p_4=${vt(P5[3])}\), \(\vec p_5=${vt(P5[4])}\).
(a) Find a basis of \(W=\operatorname{Span}\{\vec p_1,\dots,\vec p_5\}\) chosen from the \(\vec p_j\), and \(\dim W\).
(b) Write each redundant vector as a combination of the basis.
(c) Is \((2,1,2,-1)\) in \(W\)? If so, give its combination of the basis.`,
      S`(a) \(\{\vec p_1,\vec p_2,\vec p_4\}\), \(\dim W=3\); (b) \(\vec p_3=\vec p_1+2\vec p_2\), \(\vec p_5=\vec p_1-\vec p_2+2\vec p_4\); (c) yes: \(2\vec p_2-\vec p_4\)`,
      [...red(colM(P5), S`(a) Put the five vectors in the columns and row reduce`),
        S`Pivots in columns ${I45.piv.map((j) => j + 1).join(", ")}: basis \(\{\vec p_1,\vec p_2,\vec p_4\}\) (columns of the ORIGINAL matrix), \(\dim W=3\).`,
        S`(b) RREF column 3 \(=(1,2,0,0)\): \(\vec p_3=\vec p_1+2\vec p_2\). Column 5 \(=(1,-1,2,0)\): \(\vec p_5=\vec p_1-\vec p_2+2\vec p_4\). Check: \[${M(colM([P5[0], P5[1], P5[3]]))}${cv([1, -1, 2])}=${cv(P5[4])}\ ✓\]`,
        S`(c) Solve \(c_1\vec p_1+c_2\vec p_2+c_3\vec p_4=(2,1,2,-1)\): entry 3 gives \(c_2=2\); entry 1: \(2c_1+2=2\), \(c_1=0\); entry 4: \(c_3=-1\); entry 2: \(0+2-1=1\) ✓. So \((2,1,2,-1)=2\vec p_2-\vec p_4\in W\).`],
      svgT(matSvg(I45.R, I45.piv.map((c, i) => [i, c]), false), 4.6)),
    L3(S`\(\vec r_1=(1,2,0,-1)\), \(\vec r_2=(0,1,-1,1)\), \(\vec r_3=(1,\ 3,\ h^2-5,\ 0)\).
(a) For which \(h\) is \(\vec r_3\) redundant in \(\{\vec r_1,\vec r_2,\vec r_3\}\)? Give the relation.
(b) For those \(h\), extend \(\{\vec r_1,\vec r_2\}\) to a basis of \(\mathbb R^4\) using standard vectors.`,
      S`(a) \(h=\pm2\), \(\vec r_3=\vec r_1+\vec r_2\); (b) add \(\vec e_${add45[0]}\) and \(\vec e_${add45[1]}\)`,
      [...s45.steps,
        S`(a) Two zero rows: \(\vec r_3\) is a combination of \(\vec r_1,\vec r_2\) exactly when \(${fmt(z45[0].t, KT)}=0\) and \(${fmt(z45[1].t, KT)}=0\), i.e. \(h^2=4\): \(h=\pm2\). The top rows give the coefficients \(1,1\): \(\vec r_3=\vec r_1+\vec r_2=(1,3,-1,0)\) ✓.`,
        ...red(colM(E5), S`(b) Reduce \([\,\vec r_1\ \vec r_2\ \vec e_1\ \vec e_2\ \vec e_3\ \vec e_4\,]\)`),
        S`Pivots in columns ${I5e.piv.map((j) => j + 1).join(", ")}: basis \(\{\vec r_1,\vec r_2,\vec e_${add45[0]},\vec e_${add45[1]}\}\). (\(\vec r_3\) cannot help: it lies in \(\operatorname{Span}\{\vec r_1,\vec r_2\}\).)`]),
  ],
  "4.6": [
    L3(S`\(\vec v_1=${vt(V6[0])}\), \(\vec v_2=${vt(V6[1])}\), \(\vec v_3=${vt(V6[2])}\), \(\vec v_4=(k,\ k^2,\ 4,\ 2)\).
(a) Find every \(k\) for which \(\{\vec v_1,\dots,\vec v_4\}\) is NOT a basis of \(\mathbb R^4\).
(b) For \(k=3\), write \(\vec v_4\) as a combination of the others.
(c) For \(k=0\) it is a basis; find the coordinates of \(\vec x=(1,3,6,4)\).`,
      S`(a) \(k=3\) or \(k=-1\); (b) \(\vec v_4=3\vec v_1+3\vec v_2+\vec v_3\); (c) \(${vt(c60)}\)`,
      [...s46.steps,
        S`(a) \(\vec v_1,\vec v_2,\vec v_3\) give three pivots; the set is a basis exactly when \(\vec v_4\) adds a fourth, i.e. when \(${fmt(z46[0].t, KT)}\ne0\). It is NOT a basis when \(k^2-2k-3=(k-3)(k+1)=0\): \(k=3\) or \(k=-1\).`,
        S`(b) \(k=3\): the right column gives \(${vt(k3)}\): \(\vec v_4=(3,9,4,2)=3\vec v_1+3\vec v_2+\vec v_3\). Check: \(3(1,2,0,0)+3(0,1,1,0)+(0,0,1,2)=(3,9,4,2)\) ✓.`,
        S`(c) \(k=0\): \(\vec v_4=(0,0,4,2)\). Solve \(c_1\vec v_1+\dots+c_4\vec v_4=\vec x\): entry 1: \(c_1=1\); entry 2: \(2c_1+c_2=3\Rightarrow c_2=1\); entries 3, 4: \(c_2+c_3+4c_4=6\) and \(2c_3+2c_4=4\), so \(c_3+4c_4=5\), \(c_3+c_4=2\): \(c_4=1\), \(c_3=1\). Coordinates \(${vt(c60)}\).`,
        S`Check: \[${M(colM(B60))}${cv(c60)}=${cv([1, 3, 6, 4])}\ ✓\]`]),
    L3(S`\(\mathcal B=\{\vec b_1,\vec b_2,\vec b_3,\vec b_4\}\) with \(\vec b_1=(1,1,0,0)\), \(\vec b_2=(1,-1,0,0)\), \(\vec b_3=(0,0,1,1)\), \(\vec b_4=(0,0,1,-1)\).
(a) Show that \(\mathcal B\) is a basis of \(\mathbb R^4\).
(b) Find the coordinates of a general \(\vec x=(a,b,c,d)\).
(c) Use (b) for \(\vec x=(4,2,3,-1)\).`,
      S`(b) \(\left(\tfrac{a+b}2,\tfrac{a-b}2,\tfrac{c+d}2,\tfrac{c-d}2\right)\); (c) \((3,1,1,2)\)`,
      [...red(colM(BB), S`(a) Put the four vectors in the columns and row reduce`),
        S`Four pivots: the vectors are independent, and 4 independent vectors in \(\mathbb R^4\) form a basis.`,
        S`(b) \(c_1\vec b_1+c_2\vec b_2+c_3\vec b_3+c_4\vec b_4=(c_1+c_2,\ c_1-c_2,\ c_3+c_4,\ c_3-c_4)=(a,b,c,d)\). The system splits into two \(2\times2\) blocks: \(c_1=\tfrac{a+b}2\), \(c_2=\tfrac{a-b}2\), \(c_3=\tfrac{c+d}2\), \(c_4=\tfrac{c-d}2\).`,
        S`(c) \(\left(\tfrac{6}2,\tfrac22,\tfrac22,\tfrac42\right)=(3,1,1,2)\). Check: \[${M(colM(BB))}${cv([3, 1, 1, 2])}=${cv([4, 2, 3, -1])}\ ✓\]`]),
  ],
  "4.7": [
    L3(S`\(\mathcal B=\{${B7.map(vt).join(",\\ ")}\}\) and \(\vec x=${vt(x7)}\).
(a) Find \([\vec x]_{\mathcal B}\) by reducing \([\,\vec b_1\ \vec b_2\ \vec b_3\ \vec b_4\mid\vec x\,]\).
(b) Check your answer by multiplying.`,
      S`\([\vec x]_{\mathcal B}=(2,-1,1,3)\)`,
      [...st7, S`(a) The last column is \([\vec x]_{\mathcal B}=(2,-1,1,3)\). (Four pivots, so \(\mathcal B\) is a basis and the coordinates are unique.)`,
        S`(b) \[${M(colM(B7))}${cv([2, -1, 1, 3])}=${cv(x7)}=\vec x\ ✓\]`]),
    L3(S`\(\mathcal B=\{${Bc.map(vt).join(",\\ ")}\}\) and \(\mathcal C=\{${Cc.map(vt).join(",\\ ")}\}\) are bases of \(\mathbb R^3\).
(a) Find the change-of-coordinates matrix \(P\) with \([\vec x]_{\mathcal C}=P[\vec x]_{\mathcal B}\) by reducing \([\,C\mid B\,]\).
(b) If \([\vec x]_{\mathcal B}=(2,-1,1)\), find \([\vec x]_{\mathcal C}\), and check through the standard coordinates.`,
      S`(a) \(P=${M(Pm)}\); (b) \([\vec x]_{\mathcal C}=${vt(xC)}\)`,
      [...st7b, S`(a) The right half is \(P\): its column \(j\) is \([\vec b_j]_{\mathcal C}\). \[P=${M(Pm)}\]`,
        S`(b) \[[\vec x]_{\mathcal C}=${M(Pm)}${cv(xB)}=${cv(xC)}\]`,
        S`Check: \(\vec x=2\vec b_1-\vec b_2+\vec b_3=${vt(xStd)}\), and \(${xC.map((c, i) => `${c < 0 ? "-" : i ? "+" : ""}${Math.abs(c) === 1 ? "" : Math.abs(c)}${vt(Cc[i])}`).join("")}=${vt(comb(xC, Cc))}\) ✓.`]),
  ],
};
