// LINALG1 chapter 6 — computation kit for the 2026-12 exam-level upgrade: one matrix inverted both ways (Gauss–Jordan
// on [A | I], and the full cofactor matrix → adjugate → A⁻¹ = adj A / det A), and determinant chains through
// scale / swap / replacement operations. Everything shown is computed from the matrix on the page and checked.
import { am, steps, autoPlan, det, inverseQ, mmul, tq, Q, v } from "./bank/la.mjs";

const S = String.raw;
export const M = (m) => am(m, false);
export const vt = (x) => `(${x.join(",")})`;
export const D = (m) => S`\left|\begin{array}{${"c".repeat(m[0].length)}}${m.map((r) => r.join(" & ")).join(S` \\ `)}\end{array}\right|`;
export const minor = (A, i, j) => A.filter((_, r) => r !== i).map((r) => r.filter((_, c) => c !== j));
export const T = (A) => A[0].map((_, j) => A.map((r) => r[j]));
const must = (ok, msg) => { if (!ok) throw new Error(`xk6: ${msg}`); };
const pn = (x) => (x < 0 ? `(${x})` : `${x}`);
const isI = (P) => P.every((r, i) => r.every((x, j) => Math.abs(x - (i === j ? 1 : 0)) < 1e-9));

/** Gauss–Jordan on [A | I]: the steps, and A⁻¹ (fractions); checked by A A⁻¹ = I */
export function gjInv(A, intro = S`Write \([A\mid I]\)`) {
  const n = A.length, aug = A.map((r, i) => [...r, ...A.map((_, j) => (i === j ? 1 : 0))]);
  const out = steps(aug, autoPlan(aug, { cols: n }), { bar: n, intro });
  const inv = out.final.map((r) => r.slice(n));
  must(isI(mmul(A, inv.map((r) => r.map(v)))), "gjInv");
  return { steps: out.steps, inv, invQ: inverseQ(A) };
}

/** the nine cofactors C_ij of a 3 × 3, each written (−1)^{i+j}|minor| = value */
export function cofactors(A) {
  const C = A.map((_, i) => A.map((_, j) => ((i + j) % 2 ? -1 : 1) * det(minor(A, i, j))));
  const lines = A.map((_, i) => A.map((_, j) => S`C_{${i + 1}${j + 1}}=${(i + j) % 2 ? "-" : "+"}${D(minor(A, i, j))}=${C[i][j]}`).join(S`,\quad `));
  return { C, lines };
}

/** det along row 1 written out (3 × 3) */
export function expand(A) {
  const terms = A[0].map((a, j) => `${j % 2 ? "-" : "+"}${pn(a)}${D(minor(A, 0, j))}`).join("").replace(/^\+/, "");
  const vals = A[0].map((a, j) => `${j % 2 ? "-" : "+"}${pn(a)}(${det(minor(A, 0, j))})`).join("").replace(/^\+/, "");
  return S`${terms}=${vals}=${det(A)}`;
}

/** both ways: steps for the adjugate route, checked against Gauss–Jordan */
export function adjInv(A) {
  const d = det(A), { C, lines } = cofactors(A), adj = T(C);
  const inv = adj.map((r) => r.map((x) => Q(x * 1, 1))).map((r) => r.map((x) => Q(x.n, d)));
  const viaGJ = inverseQ(A);
  must(inv.every((r, i) => r.every((x, j) => Math.abs(v(x) - v(viaGJ[i][j])) < 1e-9)), "adjInv");
  // det from the cofactors of row 1 (A row 1 · C row 1)
  must(A[0].reduce((s, a, j) => s + a * C[0][j], 0) === d, "det via cofactors");
  return { d, C, adj, inv, lines };
}
/** a fraction matrix in LaTeX (entries may be {n,d}) */
export const MQ = (m) => am(m, false);
export { tq, det, mmul, inverseQ, v, Q };
