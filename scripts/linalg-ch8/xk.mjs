// Exam-level kit for the LINALG1 chapter 8 upgrade (2026-12): exact eigen-work on 3 × 3 matrices for the lessons'
// Hard level, the worksheets' Level 3 full solutions, the long answers and the hard bank. Every helper computes
// from the matrix it is given and throws if the stated eigen-data is wrong, so a typo cannot reach the site.
import { am, steps, autoPlan, mmul, inverseQ, tq, rref, det, rank } from "./bank/la.mjs";
import { num } from "./bank/kit.mjs";

const S = String.raw;
export const M = (m) => am(m, false);
export const C = (...a) => am(a.map((x) => [x]), false);
export const shift = (A, l) => A.map((r, i) => r.map((x, j) => +(x - (i === j ? l : 0)).toFixed(10)));
export const lamI = (l) => (l === 0 ? "A" : l < 0 ? `A+${-l}I` : `A-${l}I`);
export const ax = (A, x) => A.map((r) => r.reduce((s, a, j) => s + a * x[j], 0));
const r6 = (x) => +x.toFixed(6);
const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));
export const cols = (...vs) => vs[0].map((_, i) => vs.map((v) => v[i]));
const fmt = (x) => (Number.isInteger(x) ? String(x) : String(r6(x)));

/** A·x written entry by entry: "M(A) C(x) = C(a(b)+…) = C(result)" (no delimiters) */
export function pv(A, x) {
  const ex = A.map((r) => r.map((a, k) => `${a < 0 ? "-" : k ? "+" : ""}${Math.abs(a)}(${fmt(x[k])})`).join(""));
  return S`${M(A)}${C(...x.map(fmt))}=${C(...ex)}=${C(...ax(A, x).map(fmt))}`;
}
/** integer basis of Nul(B) from the RREF (each vector scaled to whole numbers, first nonzero entry positive) */
export function nullBasis(B) {
  const n = B[0].length, { m, piv } = rref(B, n);
  return [...Array(n).keys()].filter((c) => !piv.includes(c)).map((f) => {
    const x = Array(n).fill(null).map(() => ({ n: 0, d: 1 })); x[f] = { n: 1, d: 1 };
    piv.forEach((c, r) => { x[c] = { n: -m[r][f].n, d: m[r][f].d }; });
    const L = x.reduce((l, t) => (l * t.d) / gcd(l, t.d), 1);
    let y = x.map((t) => (t.n * L) / t.d);
    const g = y.reduce((a, b) => gcd(a, b), 0) || 1; y = y.map((t) => t / g);
    if (y.find((t) => t !== 0) < 0) y = y.map((t) => -t || 0);
    return y;
  });
}
/** the steps that row reduce A − λI (no bar), each operation followed by the whole matrix */
export const redSteps = (A, l) => { const B = shift(A, l); return steps(B, autoPlan(B, { cols: B.length }), { bar: false, intro: S`Row reduce \(${lamI(l)}\)` }).steps; };
/** eigenvector work for λ: reduction, free variables, basis, one check — as worked-solution steps */
export function eigSteps(A, l, { check = true } = {}) {
  const B = shift(A, l), n = A.length, rk = rank(B, n), basis = nullBasis(B);
  if (!basis.length) throw new Error(`eigSteps: ${l} is not an eigenvalue`);
  const out = redSteps(A, l);
  const names = basis.length === 1 ? "one free variable" : `${basis.length} free variables`;
  out.push(S`Rank ${rk}, so ${names}: \(E_{${l}}=\operatorname{span}\{${basis.map((b) => `(${b.join(",")})`).join(",\\ ")}\}\).` +
    (check ? S` Check: \(${pv(A, basis[0])}=${l}${C(...basis[0])}\) ✓` : ""));
  basis.forEach((b) => { if (ax(A, b).some((t, i) => Math.abs(t - l * b[i]) > 1e-9)) throw new Error("eigSteps: check failed"); });
  return { steps: out, basis };
}
/** A = PDP⁻¹ with det P = ±1 (or any invertible P): returns A (numbers), P⁻¹ (fraction text) */
export function build(P, D) {
  const Pi = inverseQ(P); if (!Pi) throw new Error("build: P singular");
  const A = mmul(P.map((r) => r.map((x, j) => x * D[j])), Pi.map((r) => r.map((q) => q.n / q.d))).map((r) => r.map(r6));
  return { A, Pi: Pi.map((r) => r.map(tq)), PiNum: Pi.map((r) => r.map((q) => q.n / q.d)) };
}
/** check that the columns of P are eigenvectors of A for D */
export function assertEig(A, P, D) {
  for (let j = 0; j < D.length; j++) { const v = P.map((r) => r[j]); if (ax(A, v).some((t, i) => Math.abs(t - D[j] * v[i]) > 1e-9)) throw new Error(`assertEig: column ${j + 1}`); }
  if (Math.abs(det(P)) < 1e-9) throw new Error("assertEig: P singular");
}
export const mat = (A) => A.map((r) => r.map(fmt));
export const mpow = (A, k) => { let X = A; for (let t = 1; t < k; t++) X = mmul(X, A); return X; };

// ---------- bank generators (one-line feedback, $…$ math) ----------
const tol = (x) => (Number.isInteger(x) ? 0 : 0.001);
const inl = (s) => s.split("\\[\\longrightarrow\\ ").join("$\\to ").split("\\[").join("$").split("\\]").join("$").split("\\(").join("$").split("\\)").join("$").replace(/ Operations?: /, " ");

/** entry i of A^k x where x = Σ c_j v_j for the given eigenpairs (checked against direct powers) */
export function powVecQ(A, vecs, lams, cs, k, i, fig) {
  vecs.forEach((v, j) => { if (ax(A, v).some((t, r) => Math.abs(t - lams[j] * v[r]) > 1e-9)) throw new Error("powVecQ: not an eigenvector"); });
  const x = vecs[0].map((_, r) => vecs.reduce((s, v, j) => s + cs[j] * v[r], 0));
  const y = vecs[0].map((_, r) => vecs.reduce((s, v, j) => s + cs[j] * lams[j] ** k * v[r], 0));
  const direct = ax(mpow(A, k), x);
  if (direct.some((t, r) => Math.abs(t - y[r]) > 1e-6)) throw new Error("powVecQ: mismatch");
  const terms = vecs.map((v, j) => `${cs[j] === 1 ? "" : cs[j]}(${lams[j]})^{${k}}${C(...v)}`).join("+").replace(/\+-/g, "-");
  return num(S`$A=${M(A)}$ has eigenvectors ${vecs.map((v) => `$(${v.join(",")})$`).join(", ")}. Find entry ${i + 1} of $A^{${k}}${C(...x)}$.`, r6(y[i]),
    S`Check each eigenvector: ${vecs.map((v, j) => `$${pv(A, v)}=${lams[j]}${C(...v)}$`).join("; ")}. Then $${C(...x)}=${vecs.map((v, j) => `${cs[j] === 1 ? "" : cs[j]}${C(...v)}`).join("+").replace(/\+-/g, "-")}$, so $A^{${k}}\vec x=${terms}=${C(...y.map(fmt))}$.`, fig, tol(y[i]));
}
/** 2 × 2 Markov chain with counts: entry i of x_k (eigen-method feedback, checked by iteration) */
export function popQ(Mx, x0, k, i, lead, fig, names = ["first", "second"]) {
  const T = x0[0] + x0[1], l2 = r6(Mx[0][0] + Mx[1][1] - 1);
  const q = [Mx[0][1] / (Mx[0][1] + Mx[1][0]), Mx[1][0] / (Mx[0][1] + Mx[1][0])];
  const c = r6(x0[0] - T * q[0]);
  let x = [...x0]; for (let t = 0; t < k; t++) x = ax(Mx, x);
  const y = [T * q[0] + c * l2 ** k, T * q[1] - c * l2 ** k];
  if (y.some((t, r) => Math.abs(t - x[r]) > 1e-6)) throw new Error("popQ: mismatch");
  const val = +x[i].toFixed(4);
  return num(lead, val, S`Eigenvalues $1$ and $\operatorname{tr}M-1=${l2}$. Steady state from $(M-I)\vec q=\vec 0$: $\vec q=(${r6(q[0])},\ ${r6(q[1])})$; the second eigenvector is $(1,-1)$. With total ${T}: $\vec x_0=${T}\vec q+c(1,-1)$ gives $c=${x0[0]}-${r6(T * q[0])}=${c}$. So $\vec x_{${k}}=${C(r6(T * q[0]), r6(T * q[1]))}${c < 0 ? "-" : "+"}${Math.abs(c)}(${l2})^{${k}}${C(1, -1)}=${C(...x.map((t) => +t.toFixed(4)))}$: the ${names[i]} entry is ${val}.`, fig, tol(val));
}
/** entry (i, j) of A = PDP⁻¹ built from eigenvectors (columns of P) and eigenvalues */
export function buildQ(vecs, lams, i, j, fig) {
  const P = cols(...vecs), { A, Pi } = build(P, lams);
  const PD = P.map((r) => r.map((x, c) => x * lams[c]));
  return num(S`$A$ has eigenvectors ${vecs.map((v, t) => `$(${v.join(",")})$ for $\\lambda=${lams[t]}$`).join(", ")}. Find $a_{${i + 1}${j + 1}}$.`, A[i][j],
    S`$P=${M(P)}$, $D=\operatorname{diag}(${lams.join(",")})$, $P^{-1}=${M(Pi)}$ (from $[P\mid I]$). $PD=${M(PD)}$ and $A=PDP^{-1}=${M(mat(A))}$. Check column ${1}: $${pv(A, vecs[0])}=${lams[0]}${C(...vecs[0])}$.`, fig, tol(A[i][j]));
}
/** entry (i, j) of the symmetric A = Σ λ u uᵀ/|u|² for mutually orthogonal u */
export function symQ(vecs, lams, i, j, fig) {
  for (let a = 0; a < vecs.length; a++) for (let b = a + 1; b < vecs.length; b++) if (Math.abs(vecs[a].reduce((s, t, r) => s + t * vecs[b][r], 0)) > 1e-12) throw new Error("symQ: not orthogonal");
  const n = vecs[0].length, A = [...Array(n)].map((_, r) => [...Array(n)].map((_, c) => r6(vecs.reduce((s, u, t) => s + (lams[t] * u[r] * u[c]) / u.reduce((q, w) => q + w * w, 0), 0))));
  const parts = vecs.map((u, t) => `\\tfrac{${lams[t]}}{${u.reduce((q, w) => q + w * w, 0)}}${C(...u)}${C(...u)}^T`).join("+");
  return num(S`A symmetric matrix has orthogonal eigenvectors ${vecs.map((v, t) => `$(${v.join(",")})$ for $\\lambda=${lams[t]}$`).join(", ")}. Find $a_{${i + 1}${j + 1}}$.`, A[i][j],
    S`$A=QDQ^T=\sum\lambda_k\vec q_k\vec q_k^T$ with $\vec q_k=\vec u_k/\|\vec u_k\|$: $A=${parts}=${M(mat(A))}$.`, fig, tol(A[i][j]));
}
/** dim E_λ / an eigenvalue test, one line, for bank use */
export const redLine = (A, l) => redSteps(A, l).map(inl).join(" ");
