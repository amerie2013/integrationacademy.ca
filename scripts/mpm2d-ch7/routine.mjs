// MPM2D chapter 7 — ONE routine for every sine-law / cosine-law solution (lessons, practice, hard level, worksheets).
//   * the formula is written with the REQUESTED quantity first:  b/sin B = a/sin A   or   sin A/a = sin B/b
//   * substitute the numbers
//   * move the left denominator to the right numerator:  b = a·sin B / sin A   or   sin A = a·sin B / b
//   * calculate; for an angle, take sin⁻¹ (cos⁻¹) of the value
//   cosine law: a² = b² + c² − 2bc cos A (side)   or   cos A = (b² + c² − a²)/(2bc) (angle), then the same steps.
// routine("html") wraps math in \( \) for lessons; routine("tex") wraps it in $ $ for the LaTeX worksheets.
const R = Math.PI / 180;
export const sinD = (d) => Math.sin(d * R);
export const cosD = (d) => Math.cos(d * R);
export const asinD = (x) => Math.asin(x) / R;
export const acosD = (x) => Math.acos(x) / R;
/** round to dp places and print without float noise */
export const fx = (v, dp = 2) => (Math.round(v * 10 ** dp) / 10 ** dp).toFixed(dp);

export function routine(mode = "html") {
  const m = mode === "html" ? (s) => `\\(${s}\\)` : (s) => `$${s}$`;
  // a step's main equation: inline in lessons; on its own displayed line in the LaTeX worksheets
  const e = mode === "html" ? (s) => ` \\(${s}\\)` : (s) => `\\\\[2pt]\\hspace*{1.4em}$\\displaystyle ${s}$\\vspace{3pt}`;
  const dg = (a) => `${a}^\\circ`;
  const prod = (s1, s2) => (s1.length === 1 && s2.length === 1 ? `${s1}${s2}` : `(${s1})(${s2})`);
  const A = (X) => `\\angle ${X}`;

  return {
    m,
    /** side by the sine law. x = unknown side (opposite angle X = ax°); k = known side (value vk) opposite K = ak° */
    sideSine({ x, X, ax, k, K, ak, vk, dp = 2 }) {
      const v = (vk * sinD(ax)) / sinD(ak);
      return {
        v: +fx(v, dp),
        steps: [
          `The unknown is the side ${m(x)}: write the sine law with ${m(x)} first:${e(`\\dfrac{${x}}{\\sin ${X}}=\\dfrac{${k}}{\\sin ${K}}`)}`,
          `Substitute:${e(`\\dfrac{${x}}{\\sin${dg(ax)}}=\\dfrac{${vk}}{\\sin${dg(ak)}}`)}`,
          `Move ${m(`\\sin${dg(ax)}`)} from the left denominator to the right numerator:${e(`${x}=\\dfrac{${vk}\\sin${dg(ax)}}{\\sin${dg(ak)}}`)}`,
          `Calculate:${e(`${x}\\approx${fx(v, dp)}`)}`,
        ],
      };
    },
    /** angle by the sine law. X = unknown angle opposite side x (value vx); K = known angle ak° opposite side k (value vk) */
    angleSine({ X, x, vx, K, k, ak, vk, dp = 1 }) {
      const s = (vx * sinD(ak)) / vk, v = asinD(s);
      return {
        v: +fx(v, dp),
        steps: [
          `The unknown is the angle ${m(A(X))}: write the sine law with ${m(`\\sin ${X}`)} first:${e(`\\dfrac{\\sin ${X}}{${x}}=\\dfrac{\\sin ${K}}{${k}}`)}`,
          `Substitute:${e(`\\dfrac{\\sin ${X}}{${vx}}=\\dfrac{\\sin${dg(ak)}}{${vk}}`)}`,
          `Move ${m(vx)} from the left denominator to the right numerator:${e(`\\sin ${X}=\\dfrac{${vx}\\sin${dg(ak)}}{${vk}}`)}`,
          `Calculate:${e(`\\sin ${X}\\approx${fx(s, 4)}`)}`,
          `Inverse sine:${e(`${A(X)}=\\sin^{-1}(${fx(s, 4)})\\approx${dg(fx(v, dp))}`)}`,
        ],
      };
    },
    /** third angle: X = 180 − a1 − a2 */
    third({ X, a1, a2, dp = 0 }) {
      const v = 180 - a1 - a2;
      return { v: +fx(v, dp), steps: [`The angles add to ${m(dg(180))}:${e(`${A(X)}=${dg(180)}-${dg(a1)}-${dg(a2)}=${dg(fx(v, dp))}`)}`] };
    },
    /** side by the cosine law: x² = s1² + s2² − 2·s1·s2·cos X, with X = ax° between sides s1 = v1 and s2 = v2 */
    sideCos({ x, X, ax, s1, v1, s2, v2, dp = 2 }) {
      const sq = v1 * v1 + v2 * v2, tw = 2 * v1 * v2, x2 = sq - tw * cosD(ax), v = Math.sqrt(x2);
      const n = (t) => +t.toFixed(6);
      return {
        v: +fx(v, dp),
        steps: [
          `The unknown is the side ${m(x)}: write the cosine law with ${m(`${x}^2`)} first:${e(`${x}^2=${s1}^2+${s2}^2-2${prod(s1, s2)}\\cos ${X}`)}`,
          `Substitute:${e(`${x}^2=${v1}^2+${v2}^2-2(${v1})(${v2})\\cos${dg(ax)}`)}`,
          `Simplify:${e(`${x}^2=${n(sq)}-${n(tw)}\\cos${dg(ax)}\\approx${fx(x2, 2)}`)}`,
          `Square root:${e(`${x}=\\sqrt{${fx(x2, 2)}}\\approx${fx(v, dp)}`)}`,
        ],
      };
    },
    /** angle by the cosine law: cos X = (s1² + s2² − x²)/(2·s1·s2); X is opposite side x */
    angleCos({ X, x, vx, s1, v1, s2, v2, dp = 1 }) {
      const num = v1 * v1 + v2 * v2 - vx * vx, den = 2 * v1 * v2, c = num / den, v = acosD(c);
      const n = (t) => +t.toFixed(6);
      return {
        v: +fx(v, dp),
        steps: [
          `The unknown is the angle ${m(A(X))}: write the cosine law with ${m(`\\cos ${X}`)} first:${e(`\\cos ${X}=\\dfrac{${s1}^2+${s2}^2-${x}^2}{2${prod(s1, s2)}}`)}`,
          `Substitute:${e(`\\cos ${X}=\\dfrac{${v1}^2+${v2}^2-${vx}^2}{2(${v1})(${v2})}`)}`,
          `Simplify:${e(`\\cos ${X}=\\dfrac{${n(num)}}{${n(den)}}\\approx${fx(c, 4)}`)}`,
          `Inverse cosine:${e(`${A(X)}=\\cos^{-1}(${fx(c, 4)})\\approx${dg(fx(v, dp))}`)}`,
        ],
      };
    },
  };
}

/** short plain-text hints in the same routine */
export const hintSideSine = (x, X, k, K) => `Start with ${x}/sin ${X} = ${k}/sin ${K}, then move sin ${X} to the right numerator.`;
export const hintAngleSine = (X, x, K, k) => `Start with sin ${X}/${x} = sin ${K}/${k}, then move ${x} to the right numerator.`;
export const hintSideCos = (x, X, s1, s2) => `Start with ${x}² = ${s1}² + ${s2}² − 2${s1}${s2} cos ${X}.`;
export const hintAngleCos = (X, x, s1, s2) => `Start with cos ${X} = (${s1}² + ${s2}² − ${x}²)/(2${s1}${s2}).`;

/** angles/sides of a triangle, for drawing figures */
export const triSAS = (b, c, A) => { const a = Math.sqrt(b * b + c * c - 2 * b * c * cosD(A)), B = acosD((a * a + c * c - b * b) / (2 * a * c)); return { a, B, C: 180 - A - B }; };
export const triSSS = (a, b, c) => { const A = acosD((b * b + c * c - a * a) / (2 * b * c)), B = acosD((a * a + c * c - b * b) / (2 * a * c)); return { A, B, C: 180 - A - B }; };

const card = (title, color, bg, items) => `<div style="border:2px solid ${color};border-radius:8px;padding:10px 14px;background:${bg};"><strong>${title}</strong><ol style="margin:6px 0 0 18px;line-height:1.9">${items.map((t) => `<li>${t}</li>`).join("")}</ol></div>`;
const SIDE_SINE = card("Sine law — a SIDE (e.g. \\(b\\))", "#1e40af", "#eff6ff", ["Unknown first: \\(\\dfrac{b}{\\sin B}=\\dfrac{a}{\\sin A}\\)", "Substitute.", "Move \\(\\sin B\\) to the right numerator: \\(b=\\dfrac{a\\sin B}{\\sin A}\\)", "Calculate."]);
const ANG_SINE = card("Sine law — an ANGLE (e.g. \\(\\angle A\\))", "#be123c", "#fff1f2", ["Unknown first: \\(\\dfrac{\\sin A}{a}=\\dfrac{\\sin B}{b}\\)", "Substitute.", "Move \\(a\\) to the right numerator: \\(\\sin A=\\dfrac{a\\sin B}{b}\\)", "Calculate, then \\(\\angle A=\\sin^{-1}(\\dots)\\)."]);
const SIDE_COS = card("Cosine law — a SIDE (e.g. \\(a\\))", "#047857", "#ecfdf5", ["Unknown first: \\(a^2=b^2+c^2-2bc\\cos A\\)", "Substitute.", "Simplify to \\(a^2=\\dots\\)", "Square root: \\(a=\\sqrt{\\dots}\\)"]);
const ANG_COS = card("Cosine law — an ANGLE (e.g. \\(\\angle A\\))", "#b45309", "#fffbeb", ["Unknown first: \\(\\cos A=\\dfrac{b^2+c^2-a^2}{2bc}\\)", "Substitute.", "Simplify to one number.", "\\(\\angle A=\\cos^{-1}(\\dots)\\)"]);
/** the routine as cards: "sine", "cosine" or "both" */
export const routineBox = (kind = "both") => `<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:12px;margin:10px 0;">${[...(kind !== "cosine" ? [SIDE_SINE, ANG_SINE] : []), ...(kind !== "sine" ? [SIDE_COS, ANG_COS] : [])].join("")}</div>`;
