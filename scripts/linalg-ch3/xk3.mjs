// LINALG1 chapter 3 — computation kit (copied from linalg-ch5/xk5.mjs via ch.4/ch.7) for the 2026-12 exam-level upgrade. Every basis, dimension and coordinate shown
// in the new hard content is computed here from the matrix on the page (and checked), never typed by hand.
import { rref, v as num, am, steps, autoPlan } from "./bank/la.mjs";

const S = String.raw;
export const M = (m) => am(m, false);
export const vt = (x) => `(${x.join(",")})`;
export const T = (A) => A[0].map((_, j) => A.map((r) => r[j]));
export const mulv = (A, x) => A.map((r) => r.reduce((s, a, j) => s + a * x[j], 0));
const eq = (a, b) => a.length === b.length && a.every((x, i) => Math.abs(x - b[i]) < 1e-9);

/** numeric RREF, pivot columns, free columns, null-space basis (one vector per free column) */
export function info(A) {
  const n = A[0].length, R = rref(A, n), m = R.m.map((r) => r.map(num));
  const piv = [];
  m.forEach((r) => { const j = r.findIndex((x) => Math.abs(x) > 1e-12); if (j >= 0) piv.push(j); });
  const free = [...Array(n).keys()].filter((j) => !piv.includes(j));
  const nul = free.map((f) => {
    const x = Array(n).fill(0); x[f] = 1;
    piv.forEach((p, i) => { x[p] = -m[i][f]; });
    return x.map((t) => (Math.abs(t) < 1e-12 ? 0 : +t.toFixed(10)));
  });
  nul.forEach((x) => { if (!eq(mulv(A, x), Array(A.length).fill(0))) throw new Error("null basis wrong"); });
  return { R: m, rank: piv.length, piv, free, nul, rows: m.slice(0, piv.length) };
}

/** the row reduction of a plain (non-augmented) matrix, step by step */
export const red = (A, intro = "Row reduce") => steps(A, autoPlan(A, { cols: A[0].length }), { bar: false, intro }).steps;

/** coordinates of x in the (independent) columns vs: solves and checks */
export function coords(vs, x) {
  const aug = vs[0].map((_, i) => [...vs.map((u) => u[i]), x[i]]);
  const I = info(aug);
  if (I.piv.includes(vs.length)) throw new Error("not in span");
  const c = I.R.slice(0, vs.length).map((r) => +r[vs.length].toFixed(10));
  const back = vs[0].map((_, i) => vs.reduce((s, u, k) => s + c[k] * u[i], 0));
  if (!eq(back, x)) throw new Error("coords wrong");
  return c;
}

/** "x = s u + t w" text for a null-space basis, with parameter names */
export const comb = (vs, names = ["r", "s", "t", "u"]) => vs.map((u, i) => `${names[i]}${vt(u)}`).join("+");
export const subs = ["₁", "₂", "₃", "₄", "₅", "₆"];
export const colsTxt = (js) => js.map((j) => j + 1).join(", ");
export { S };
