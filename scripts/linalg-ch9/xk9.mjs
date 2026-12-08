// Exam-level kit for the LINALG1 chapter 9 upgrade (2026-12): exact Gram–Schmidt (fractions), projections onto
// orthogonal sets, normal equations, and least-squares lines with decimal data — as worked-solution steps (\( \)
// math) for lessons, worksheets and long answers, plus one-line bank versions. Everything is computed from the data.
import { am, steps, autoPlan } from "./bank/la.mjs";
import { num } from "./bank/kit.mjs";

const S = String.raw;
export const M = (m) => am(m, false);
export const C = (...a) => am(a.map((x) => [x]), false);
const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));
// --- tiny exact rationals ---
const R = (n, d = 1) => { if (d < 0) { n = -n; d = -d; } const g = gcd(n, d) || 1; return { n: n / g, d: d / g }; };
const add = (a, b) => R(a.n * b.d + b.n * a.d, a.d * b.d);
const mul = (a, b) => R(a.n * b.n, a.d * b.d);
const neg = (a) => R(-a.n, a.d);
export const ft = (a) => (a.d === 1 ? String(a.n) : `${a.n < 0 ? "-" : ""}\\tfrac{${Math.abs(a.n)}}{${a.d}}`);
const dotI = (a, b) => a.reduce((s, x, i) => s + x * b[i], 0);
const r4 = (x) => +x.toFixed(4);
const nf = (x) => String(r4(x));
const sumTxt = (xs) => xs.map((x, i) => (i && x >= 0 ? "+" : "") + nf(x)).join("");
const dotTxt = (a, b) => a.map((x, i) => `${i && x >= 0 ? "+" : ""}${x}(${b[i]})`).join("");
export const vt = (x) => `(${x.join(",")})`;
const intify = (w) => { // rational vector -> smallest integer multiple (first nonzero sign kept)
  const L = w.reduce((l, t) => (l * t.d) / gcd(l, t.d), 1);
  let y = w.map((t) => (t.n * L) / t.d); const g = y.reduce((a, b) => gcd(a, b), 0) || 1; y = y.map((t) => t / g);
  return y;
};
export const sqrtTxt = (n2) => { let k = 1; for (let f = 2; f * f <= n2; f++) if (n2 % (f * f) === 0) k = f; const r = n2 / (k * k); return r === 1 ? String(k) : `${k === 1 ? "" : k}\\sqrt{${r}}`; };

/** Gram–Schmidt with exact fractions; each w_k is rescaled to whole numbers before it is used again. */
export function gsSteps(vs, { normalise = true } = {}) {
  const ws = [], out = [];
  vs.forEach((v, k) => {
    if (k === 0) { ws.push([...v]); out.push(S`\(\vec w_1=\vec v_1=${vt(v)}\), \(\vec w_1\cdot\vec w_1=${dotI(v, v)}\).`); return; }
    let w = v.map((x) => R(x)); const terms = [];
    ws.forEach((u, j) => { const c = R(dotI(v, u), dotI(u, u)); terms.push({ j, c, dv: dotI(v, u), uu: dotI(u, u) }); w = w.map((t, i) => add(t, neg(mul(c, R(u[i]))))); });
    const zero = w.every((t) => t.n === 0);
    const coefTxt = terms.map(({ j, dv, uu }) => S`\(\vec v_{${k + 1}}\cdot\vec w_{${j + 1}}=${dotTxt(v, ws[j])}=${dv}\)`).join(", ");
    const expr = terms.map(({ j, c }) => `${c.n < 0 ? "+" : "-"}${ft(R(Math.abs(c.n), c.d))}${C(...ws[j])}`).join("");
    if (zero) { out.push(S`${coefTxt}. \(\vec v_{${k + 1}}${terms.map(({ j, c }) => `${c.n < 0 ? "+" : "-"}${ft(R(Math.abs(c.n), c.d))}\\vec w_{${j + 1}}`).join("")}=\vec 0\): \(\vec v_{${k + 1}}\) is in the span of the earlier vectors, so it adds nothing.`); return; }
    const wi = intify(w), scale = R(wi.find((t) => t !== 0), w.find((t) => t.n !== 0).n === 0 ? 1 : 1);
    out.push(S`${coefTxt}. \[\vec v_{${k + 1}}${expr.replace(/^(.)/, "$1")}=${C(...v)}${expr}=${C(...w.map(ft))}.\]`);
    const same = w.every((t, i) => t.d === 1 && t.n === wi[i]);
    if (!same) out.push(S`Rescale (any nonzero multiple stays perpendicular): \(\vec w_{${k + 1}}=${vt(wi)}\), \(\vec w_{${k + 1}}\cdot\vec w_{${k + 1}}=${dotI(wi, wi)}\).`);
    else out.push(S`\(\vec w_{${k + 1}}\cdot\vec w_{${k + 1}}=${dotI(wi, wi)}\).`);
    ws.push(wi);
  });
  for (let a = 0; a < ws.length; a++) for (let b = a + 1; b < ws.length; b++) if (dotI(ws[a], ws[b]) !== 0) throw new Error("gsSteps: not orthogonal");
  if (normalise) out.push(S`Check: ${ws.map((a, i) => ws.slice(i + 1).map((b, j) => S`\(\vec w_{${i + 1}}\cdot\vec w_{${i + j + 2}}=0\)`).join(", ")).filter(Boolean).join(", ")}. Normalise: ${ws.map((w, i) => S`\(\vec u_{${i + 1}}=\tfrac1{${sqrtTxt(dotI(w, w))}}${vt(w)}\)`).join(", ")}.`);
  return { steps: out, ws, n2: ws.map((w) => dotI(w, w)) };
}
/** projection of y onto span of mutually orthogonal integer vectors */
export function projSteps(us, y) {
  for (let a = 0; a < us.length; a++) for (let b = a + 1; b < us.length; b++) if (dotI(us[a], us[b]) !== 0) throw new Error("projSteps: not orthogonal");
  let p = y.map(() => R(0)); const cs = [];
  us.forEach((u) => { const c = R(dotI(y, u), dotI(u, u)); cs.push(c); p = p.map((t, i) => add(t, mul(c, R(u[i])))); });
  const z = y.map((t, i) => add(R(t), neg(p[i]))), d2 = z.reduce((s, t) => add(s, mul(t, t)), R(0));
  const st = [
    S`Coefficients \(\tfrac{\vec y\cdot\vec u_i}{\vec u_i\cdot\vec u_i}\): ${us.map((u, i) => S`\(\tfrac{${dotTxt(y, u)}}{${dotI(u, u)}}=${ft(cs[i])}\)`).join(", ")}.`,
    S`\[\hat y=${us.map((u, i) => `${i && cs[i].n >= 0 ? "+" : ""}${ft(cs[i])}${C(...u)}`).join("")}=${C(...p.map(ft))}.\]`,
    S`\(\vec z=\vec y-\hat y=${C(...z.map(ft))}\); check \(${us.map((u) => S`\vec z\cdot${vt(u)}=0`).join(",\\ ")}\). Distance \(\|\vec z\|=\sqrt{${ft(d2)}}\approx${nf(Math.sqrt(d2.n / d2.d))}\).`,
  ];
  us.forEach((u) => { if (z.reduce((s, t, i) => add(s, mul(t, R(u[i]))), R(0)).n !== 0) throw new Error("projSteps: z not perpendicular"); });
  return { steps: st, p: p.map((t) => t.n / t.d), z: z.map((t) => t.n / t.d), dist: Math.sqrt(d2.n / d2.d) };
}
/** normal equations AᵀAx̂ = Aᵀb (integer data), full row reduction */
export function normalSteps(A, b) {
  const At = A[0].map((_, j) => A.map((r) => r[j])), AtA = At.map((r) => At.map((c) => dotI(r, c))), Atb = At.map((r) => dotI(r, b));
  const aug = AtA.map((r, k) => [...r, Atb[k]]);
  const red = steps(aug, autoPlan(aug, { cols: A[0].length }), { intro: S`Normal equations \(A^TA\hat x=A^T\vec b\) with \(A^TA=${M(AtA)}\), \(A^T\vec b=${C(...Atb)}\)` });
  const x = red.final.map((r) => r[A[0].length].n / r[A[0].length].d);
  return { steps: red.steps, x, AtA, Atb };
}
/** least-squares line y = b0 + b1 x for decimal data (sums written out, 2 × 2 elimination) */
export function lineSteps(pts) {
  const n = pts.length, xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]);
  const sx = r4(xs.reduce((a, b) => a + b, 0)), sy = r4(ys.reduce((a, b) => a + b, 0)), sxx = r4(xs.reduce((a, b) => a + b * b, 0)), sxy = r4(pts.reduce((a, p) => a + p[0] * p[1], 0));
  const b1 = (n * sxy - sx * sy) / (n * sxx - sx * sx), b0 = (sy - b1 * sx) / n, f = sx / n;
  const st = [
    S`Model \(y=\beta_0+\beta_1x\): \(X\vec\beta\approx\vec y\) with \[X=${M(xs.map((x) => [1, x]))},\qquad\vec y=${C(...ys)}.\]`,
    S`\(\sum x=${sumTxt(xs)}=${nf(sx)}\), \(\sum x^2=${nf(sxx)}\), \(\sum y=${sumTxt(ys)}=${nf(sy)}\), \(\sum xy=${sumTxt(pts.map((p) => r4(p[0] * p[1])))}=${nf(sxy)}\).`,
    S`\[X^TX=${M([[n, nf(sx)], [nf(sx), nf(sxx)]])},\qquad X^T\vec y=${C(nf(sy), nf(sxy))}.\]`,
    S`\[${am([[n, nf(sx), nf(sy)], [nf(sx), nf(sxx), nf(sxy)]])}\xrightarrow{R_2\to R_2-${nf(f)}R_1}${am([[n, nf(sx), nf(sy)], [0, nf(sxx - f * sx), nf(sxy - f * sy)]])}\]`,
    S`\(\beta_1=\tfrac{${nf(sxy - f * sy)}}{${nf(sxx - f * sx)}}\approx${nf(b1)}\), then \(${n}\beta_0=${nf(sy)}-${nf(sx)}\beta_1\Rightarrow\beta_0\approx${nf(b0)}\). Line: \(y\approx${nf(b0)}${b1 < 0 ? "" : "+"}${nf(b1)}x\).`,
  ];
  return { steps: st, b0, b1, sums: { n, sx, sy, sxx, sxy } };
}
/** MATLAB / Octave code for a least-squares line (plain text lines, no backslash-paren pairs) */
export const matlabLine = (pts) => [
  `x = [${pts.map((p) => p[0]).join(" ")}]';`,
  `y = [${pts.map((p) => p[1]).join(" ")}]';`,
  "X = [ones(size(x)) x];          % design matrix",
  "beta = inv(X'*X)*(X'*y)         % normal equations",
  "beta = X \\ y                    % same answer (backslash = least squares)",
];

// ---------- bank ----------
const inl = (s) => s.split("\\[").join("$").split("\\]").join("$").split("\\(").join("$").split("\\)").join("$");
const tol = (x) => (Number.isInteger(x) ? 0 : 0.001);
/** intercept / slope / prediction / x-intercept of the least-squares line for decimal data */
export function lineDecQ(pts, what, lead, fig, at) {
  const { steps: st, b0, b1 } = lineSteps(pts);
  const val = r4(what === "b0" ? b0 : what === "b1" ? b1 : what === "pred" ? b0 + b1 * at : -b0 / b1);
  const tail = what === "pred" ? S` Prediction: $${nf(b0)}${b1 < 0 ? "" : "+"}${nf(b1)}(${at})\approx${val}$.` : what === "xint" ? S` Zero when $x=-\beta_0/\beta_1\approx${val}$.` : "";
  return num(lead, val, inl(st.slice(1).join(" ")) + tail, fig, tol(val) || 0.01);
}
/** entry i of the unscaled-then-integer Gram–Schmidt vector w_k (exact) */
export function gsIntQ(vs, k, i, lead, fig) {
  const { steps: st, ws } = gsSteps(vs, { normalise: false });
  return num(lead ?? S`Apply Gram–Schmidt to ${vs.map((v) => `$${vt(v)}$`).join(", ")}, rescaling each $\vec w$ to whole numbers with no common factor (first nonzero entry as it comes). Give entry ${i + 1} of $\vec w_{${k + 1}}$.`, ws[k][i], inl(st.slice(0, 2 * k + 1).join(" ")), fig);
}
