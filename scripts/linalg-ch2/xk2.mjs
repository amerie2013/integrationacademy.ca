// Exam-level kit for the LINALG1 chapter 2 upgrade (2026-12): Gauss–Jordan on wide systems (3 × 5, 4 × 6) written as
// full matrix steps, then the vector form x = p + s u + t w, the homogeneous solution read off from it, its
// dimension, and the check A p = b, A[u w] = 0 as displayed products. Everything is computed from the matrix.
import { steps, autoPlan, solve, rref, v, am, tq, stepsLine } from "./bank/la.mjs";
import { num } from "./bank/kit.mjs";

const S = String.raw;
export const M = (m) => am(m, false);
export const C = (...a) => am(a.map((x) => [x]), false);
const PAR = ["s", "t", "r", "q"];
const dot = (a, b) => a.reduce((s, x, i) => s + x * b[i], 0);
export const vt = (x) => `(${x.join(",")})`;
const nfx = (x) => (Number.isInteger(x) ? String(x) : tq(frac(x)));
function frac(x) { for (let d = 1; d <= 840; d++) if (Math.abs(x * d - Math.round(x * d)) < 1e-9) return { n: Math.round(x * d), d }; return { n: x, d: 1 }; }
/** "5-3s-3t" from a constant and coefficients on the parameters */
function expr(c, coefs, names) {
  let out = c !== 0 || coefs.every((k) => k === 0) ? nfx(c) : "";
  coefs.forEach((k, m) => {
    if (k === 0) return;
    const a = Math.abs(k), sign = k < 0 ? "-" : out ? "+" : "";
    out += `${sign}${a === 1 ? "" : nfx(a)}${names[m]}`;
  });
  return out;
}

/** full Gauss–Jordan solution in vector form (consistent systems with free variables, or unique ones) */
export function vecForm(aug, { intro = "Write the augmented matrix", check = true, names = PAR } = {}) {
  const n = aug[0].length - 1, A = aug.map((r) => r.slice(0, n)), b = aug.map((r) => r[n]);
  const red = steps(aug, autoPlan(aug, { cols: n }), { intro });
  const sol = solve(aug);
  if (sol.kind === "none") throw new Error("vecForm: inconsistent");
  const R = rref(aug, n).m.map((r) => r.map(v));
  const piv = [], free = [];
  for (let j = 0, i = 0; j < n; j++) { if (i < R.length && Math.abs(R[i][j] - 1) < 1e-12 && R.every((r, k) => k === i || Math.abs(r[j]) < 1e-12)) { piv.push(j); i++; } else free.push(j); }
  const p = Array(n).fill(0), dirs = free.map(() => Array(n).fill(0));
  free.forEach((f, m) => { dirs[m][f] = 1; });
  piv.forEach((c, i) => { p[c] = R[i][n]; free.forEach((f, m) => { dirs[m][c] = -R[i][f]; }); });
  if (A.some((r, i) => Math.abs(dot(r, p) - b[i]) > 1e-9) || dirs.some((d) => A.some((r) => Math.abs(dot(r, d)) > 1e-9))) throw new Error("vecForm: check failed");
  const out = [...red.steps];
  if (!free.length) { out.push(S`Every column of the coefficient part has a pivot: the unique solution is \(\vec x=${vt(p.map(nfx))}\).`); return { steps: out, p, dirs, piv, free, A, b }; }
  const nm = free.map((_, m) => names[m]);
  out.push(S`Pivots in columns ${piv.map((c) => c + 1).join(", ")}; free variables ${free.map((f, m) => S`\(x_{${f + 1}}=${nm[m]}\)`).join(", ")}. Each row of the RREF gives one pivot variable: ${piv.map((c, i) => S`\(x_{${c + 1}}=${expr(R[i][n], free.map((f) => -R[i][f]), nm)}\)`).join(", ")}.`);
  out.push(S`Vector form: \[\vec x=${C(...p.map(nfx))}${dirs.map((d, m) => `+${nm[m]}${C(...d.map(nfx))}`).join("")}.\]`);
  out.push(S`The homogeneous system \(A\vec x=\vec 0\) has the same RREF with a zero last column, so without more elimination its solutions are \(${dirs.map((d, m) => `${nm[m]}${vt(d.map(nfx))}`).join("+")}\): a ${free.length}-dimensional solution set (${free.length} free variable${free.length > 1 ? "s" : ""}).`);
  if (check) out.push(S`Check with products: \[${M(A)}${C(...p.map(nfx))}=${C(...b)}\qquad ${M(A)}${M(p.map((_, k) => dirs.map((d) => nfx(d[k]))))}=${M(A.map(() => dirs.map(() => 0)))}.\]`);
  return { steps: out, p, dirs, piv, free, A, b };
}
/** build an integer system E·[R | d] (E invertible) — used only while designing data */
export const mix = (E, R) => E.map((e) => R[0].map((_, j) => e.reduce((s, x, k) => s + x * R[k][j], 0)));

// ---------- bank ----------
/** entry i of the particular solution p (free variables 0), or of direction k */
export function vecQ(aug, what, lead, fig) {
  const { p, dirs, free } = vecForm(aug, { check: false });
  const val = what.dir === undefined ? p[what.i] : dirs[what.dir][what.i];
  const fv = free.map((f) => `x_{${f + 1}}`).join(", ");
  const R = rref(aug, aug[0].length - 1).m;
  return num(lead, val, `${stepsLine(aug)} Free ${fv}. Vector form: $\\vec x=${vt(p.map(nfx))}${dirs.map((d, m) => `+${PAR[m]}${vt(d.map(nfx))}`).join("")}$.`, fig, Number.isInteger(val) ? 0 : 0.001);
}
