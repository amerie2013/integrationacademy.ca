// Owner's handwritten method for locating a radian angle (2026-12-14, MHF4U 4.2):
//   1. number line: quadrant boundaries 0, π/2, π, 3π/2, 2π rewritten over a common denominator, angle placed between them
//   2. inequality → quadrant
//   3. reference-angle equation (Q2: angle = π − θ, Q3: angle = π + θ, Q4: angle = 2π − θ), solved with the common
//      denominator, then converted to degrees.
// locate(n, d, tex) for the angle nπ/d (0 < nπ/d ≤ 2π) returns { table, ineq, quad, ref } as HTML (\( \)) or LaTeX ($ $).
import { mt } from "../mhf4u-ch6/extab.mjs";
import { mtT } from "../mhf4u-ch6/extab.mjs";

const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));
const lcm = (a, b) => (a * b) / gcd(a, b);
/** nπ/d as LaTeX; simplify=true reduces the fraction */
export const pf = (n, d, simplify = true) => {
  if (simplify) { const g = gcd(n, d) || 1; n /= g; d /= g; }
  if (n === 0) return "0";
  const top = n === 1 ? "\\pi" : `${n}\\pi`;
  return d === 1 ? top : `\\frac{${top}}{${d}}`;
};

export function locate(n, d, tex = false) {
  const m = (s) => (tex ? `$${s}$` : `\\(${s}\\)`);
  const hi = (s) => (tex ? `\\textcolor{red}{${s}}` : `<span style="color:#dc2626;font-weight:700;">${s}</span>`);
  const L = lcm(2, d), k = L / d, N = n * k; // angle = Nπ/L
  const B = [0, 1, 2, 3, 4].map((i) => (i * L) / 2); // boundaries in units of π/L
  const head = ["angle"], row = [tex ? `over ${L}` : `over ${L} (same denominator)`];
  let placed = false;
  for (const b of B) {
    if (!placed && N < b) { head.push(hi(m(pf(n, d)))); row.push(hi(m(pf(N, L, false)))); placed = true; }
    if (N === b) { head.push(hi(m(pf(b, L)))); row.push(hi(m(pf(b, L, false)))); placed = true; continue; }
    head.push(m(pf(b, L))); row.push(m(pf(b, L, false)));
  }
  const table = (tex ? mtT : mt)(head, [row]);
  const q = Math.min(4, Math.floor(N / (L / 2)) + 1);
  const onAxis = N % (L / 2) === 0;
  const lo = (q - 1) * (L / 2), up = q * (L / 2);
  const lt = tex ? "<" : "\\lt";
  const A = pf(n, d);
  const ineq = onAxis
    ? `${m(A)} lands exactly on a boundary, so the terminal arm lies on an axis (no quadrant, no reference angle).`
    : `${m(`${pf(lo, L, false)}${lt}${pf(N, L, false)}${lt}${pf(up, L, false)}`)}, that is ${m(`${pf(lo, L)}${lt}${A}${lt}${pf(up, L)}`)}, so the angle is in ${tex ? `\\textbf{Q${q}}` : `<b>Q${q}</b>`}.`;
  let ref = "";
  if (!onAxis && q > 1) {
    const r = q === 2 ? (L / 2) * 2 - N : q === 3 ? N - L : 2 * L - N; // reference angle in units of π/L
    const deg = Math.round((r * 180) / L * 100) / 100;
    const eq = q === 2 ? `${A}=\\pi-\\theta` : q === 3 ? `${A}=\\pi+\\theta` : `${A}=2\\pi-\\theta`;
    const solve = q === 2 ? `\\theta=\\pi-${A}=${pf(L, L, false)}-${pf(N, L, false)}`
      : q === 3 ? `\\theta=${A}-\\pi=${pf(N, L, false)}-${pf(L, L, false)}`
      : `\\theta=2\\pi-${A}=${pf(2 * L, L, false)}-${pf(N, L, false)}`;
    ref = `In Q${q} the angle is ${m(q === 2 ? "\\pi-\\theta" : q === 3 ? "\\pi+\\theta" : "2\\pi-\\theta")}, where ${m("\\theta")} is the reference angle: ${m(eq)}. Solve for ${m("\\theta")} with the common denominator: ${m(`${solve}=${pf(r, L, false)}${pf(r, L, false) === pf(r, L) ? "" : `=${pf(r, L)}`}=${deg}^\\circ`)}.`;
  } else if (!onAxis) ref = `In Q1 the angle is its own reference angle: ${m(`\\theta=${A}=${Math.round((n * 180) / d * 100) / 100}^\\circ`)}.`;
  return { table, ineq, quad: q, ref, onAxis };
}
