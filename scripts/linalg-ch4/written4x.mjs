// LINALG1 chapter 4 — exam-length long-answer questions (2026-12 upgrade): 9–10 marks, linked parts, every reduction
// written out (stepsLine). Appended to WRITTEN in written.mjs (inserted by prompt, so the older questions stay).
// Pruning five vectors of ℝ⁴, a dependence condition with a quadratic, a span with a parameter and its equation, and
// coordinates with a change-of-basis matrix. Every value is checked here; the data appear nowhere else.
import { F } from "./bank/gen4.mjs";
import { am, stepsLine, tq } from "./bank/la.mjs";
import { info, coords, T } from "./xk4.mjs";

const S = String.raw;
const TT = { 2: "4.2 Spanning Sets of ℝⁿ", 3: "4.3 Linear Dependence and Independence", 5: "4.5 Dependence Relations and Reducing a Spanning Set", 7: "4.7 Coordinates with Respect to a Basis" };
const W = (t, points, prompt, feedback, fig) => ({ topic: TT[t], difficulty: "hard", points, prompt, feedback, kind: "long_answer", answer: null, choices: null, fig });
const must = (ok, msg) => { if (!ok) throw new Error(`written4x: ${msg}`); };
const same = (a, b) => a.length === b.length && a.every((x, i) => Math.abs(x - b[i]) < 1e-9);
const comb = (cs, vs) => vs[0].map((_, i) => vs.reduce((s, u, k) => s + cs[k] * u[i], 0));
const vt = (x) => `(${x.join(",")})`;
const M = (m) => am(m, false);
const D = (s) => s.replace(/\\\(|\\\)/g, "$");
const fr = (x) => { for (let d = 1; d <= 12; d++) if (Math.abs(x * d - Math.round(x * d)) < 1e-9) return tq({ n: Math.round(x * d), d }); throw new Error("fr"); };
const pic = (vs, label) => F.row([[T(vs), { label }]]);

// 4.5 pruning
const Q5 = [[1, 1, 2, 0], [2, 1, 3, 1], [0, 1, 1, -1], [1, 0, 1, 2], [2, 0, 2, 3]];
const I5 = info(T(Q5));
must(same(I5.piv, [0, 1, 3]) && same(comb([2, -1], [Q5[0], Q5[1]]), Q5[2]) && same(comb([-1, 1, 1], [Q5[0], Q5[1], Q5[3]]), Q5[4]), "5ab");
must(same(comb([0, 1, 1], [Q5[0], Q5[1], Q5[3]]), [3, 1, 4, 3]), "5c");
const E5 = [Q5[0], Q5[1], Q5[3], [1, 0, 0, 0], [0, 1, 0, 0], [0, 0, 1, 0], [0, 0, 0, 1]], IE5 = info(T(E5));
const add5 = IE5.piv.filter((j) => j >= 3).map((j) => j - 2);
must(add5.length === 1, "5d");
// 4.3 dependence with a quadratic
const W3 = [[1, 1, 0, 1], [1, 0, 1, -1], [0, 1, 2, 1]], w4 = (k) => [k, 1, k * k, -1], y3 = [2, -5, 1, 3];
must(W3.every((w) => w.reduce((s, x, i) => s + x * y3[i], 0) === 0) && info(T(W3)).rank === 3, "3 left null");
must([2, -4].every((k) => info(T([...W3, w4(k)])).rank === 3) && [0, 1, -1].every((k) => info(T([...W3, w4(k)])).rank === 4), "3 roots");
const c32 = coords(W3, w4(2)), c3m = coords(W3, w4(-4));
// 4.2 span with a parameter
const U2 = [[1, 0, 2, 1], [0, 1, 1, -1]], u3 = (k) => [1, k, k * k, 1 - k];
must([2, -1].every((k) => info(T([...U2, u3(k)])).rank === 2) && info(T([...U2, u3(0)])).rank === 3, "2b");
must([...U2, u3(0)].every((u) => -u[0] + u[1] + u[3] === 0) && -1 + 0 + 0 !== 0, "2c");
// 4.7 coordinates and change of basis
const Bv = [[1, 0, 1], [2, 1, 0], [1, 1, 2]], Cv = [[1, 1, 0], [0, 1, 1], [1, 0, 1]];
must(info(T(Bv)).rank === 3 && info(T(Cv)).rank === 3, "7a");
const xB = [2, -1, 1], x = comb(xB, Bv);
must(same(x, [1, 0, 4]), "7b");
const P = T(Bv.map((b) => coords(Cv, b))), xC = P.map((r) => r.reduce((s, a, j) => s + a * xB[j], 0));
must(same(coords(Cv, x), xC), "7d");
const CB = T(Cv).map((r, i) => [...r, ...T(Bv)[i]]);

export const WX = [
  W(5, 10, D(S`Let \(\vec q_1=${vt(Q5[0])}\), \(\vec q_2=${vt(Q5[1])}\), \(\vec q_3=${vt(Q5[2])}\), \(\vec q_4=${vt(Q5[3])}\), \(\vec q_5=${vt(Q5[4])}\) and \(W=\operatorname{Span}\{\vec q_1,\dots,\vec q_5\}\). (a) Find a basis of \(W\) chosen from the \(\vec q_j\), and \(\dim W\). [4] (b) Write each redundant vector as a combination of the basis. [2] (c) Is \(\vec b=(3,1,4,3)\) in \(W\)? Justify. [2] (d) Extend your basis to a basis of \(\mathbb R^4\) with one standard vector, using pivot columns. [2]`),
    D(S`(a) Vectors as columns: ${stepsLine(T(Q5), { aug: false })} Pivots in columns 1, 2, 4: basis \(\{\vec q_1,\vec q_2,\vec q_4\}\) (columns of the original matrix), \(\dim W=3\). (b) RREF column 3 \(=(2,-1,0,0)\): \(\vec q_3=2\vec q_1-\vec q_2\); column 5 \(=(-1,1,1,0)\): \(\vec q_5=-\vec q_1+\vec q_2+\vec q_4\). Check: \(-${vt(Q5[0])}+${vt(Q5[1])}+${vt(Q5[3])}=${vt(Q5[4])}\) ✓. (c) ${stepsLine(T([Q5[0], Q5[1], Q5[3], [3, 1, 4, 3]]))} Consistent: \(\vec b=\vec q_2+\vec q_4\in W\); check \((2,1,3,1)+(1,0,1,2)=(3,1,4,3)\) ✓. (d) ${stepsLine(T(E5), { aug: false })} Pivots in columns ${IE5.piv.map((j) => j + 1).join(", ")}: add \(\vec e_${add5[0]}\); \(\{\vec q_1,\vec q_2,\vec q_4,\vec e_${add5[0]}\}\) is a basis of \(\mathbb R^4\) (4 independent vectors).`),
    pic(Q5, "[q₁ q₂ q₃ q₄ q₅]")),
  W(3, 9, D(S`Let \(\vec w_1=${vt(W3[0])}\), \(\vec w_2=${vt(W3[1])}\), \(\vec w_3=${vt(W3[2])}\) and \(\vec w_4=(k,\ 1,\ k^2,\ -1)\). (a) Show that \(\{\vec w_1,\vec w_2,\vec w_3\}\) is independent. [2] (b) Show that \(\vec b\in\operatorname{Span}\{\vec w_1,\vec w_2,\vec w_3\}\) exactly when \(2b_1-5b_2+b_3+3b_4=0\). [3] (c) Find every \(k\) for which \(\{\vec w_1,\dots,\vec w_4\}\) is dependent. [2] (d) For each such \(k\), write \(\vec w_4\) as a combination of \(\vec w_1,\vec w_2,\vec w_3\). [2]`),
    D(S`(a) ${stepsLine(T(W3), { aug: false })} Three pivots: independent. (b) The span is 3-dimensional, so it is a hyperplane \(y\cdot\vec b=0\). Find \(\vec y\perp\vec w_1,\vec w_2,\vec w_3\): ${stepsLine(W3.map((w) => [...w, 0]))} gives \(\vec y=t(2,-5,1,3)\). Check: \(2-5+0+3=0\), \(2+0+1-3=0\), \(0-5+2+3=0\) ✓. So \(\vec b\in\) span \(\Leftrightarrow 2b_1-5b_2+b_3+3b_4=0\). (c) \(2k-5+k^2-3=0\Rightarrow k^2+2k-8=(k-2)(k+4)=0\): \(k=2\) or \(k=-4\) (\(\vec w_4\) is then in the span of the independent three). (d) \(k=2\): ${stepsLine(T([...W3, w4(2)]))} \(\vec w_4=${c32.map((c, i) => `${c < 0 ? "-" : i ? "+" : ""}${Math.abs(c) === 1 ? "" : Math.abs(c)}\\vec w_${i + 1}`).join("")}\). \(k=-4\): ${stepsLine(T([...W3, w4(-4)]))} \(\vec w_4=${c3m.map((c, i) => `${c < 0 ? "-" : i ? "+" : ""}${Math.abs(c) === 1 ? "" : Math.abs(c)}\\vec w_${i + 1}`).join("")}\). Checks: \(${vt(comb(c32, W3))}=${vt(w4(2))}\) ✓, \(${vt(comb(c3m, W3))}=${vt(w4(-4))}\) ✓.`),
    pic([...W3, ["k", 1, "k²", -1]], "[w₁ w₂ w₃ w₄]")),
  W(2, 9, D(S`Let \(\vec u_1=${vt(U2[0])}\), \(\vec u_2=${vt(U2[1])}\), \(\vec u_3=(1,\ k,\ k^2,\ 1-k)\). (a) Explain why \(\{\vec u_1,\vec u_2,\vec u_3\}\) never spans \(\mathbb R^4\). [1] (b) Find every \(k\) for which \(\operatorname{Span}\{\vec u_1,\vec u_2,\vec u_3\}\) is only 2-dimensional. [3] (c) For \(k=0\), find an equation of the form \(a_1x_1+a_2x_2+a_3x_3+a_4x_4=0\) describing the span, and check it on all three vectors. [3] (d) For \(k=0\), give a fourth vector that makes a basis of \(\mathbb R^4\), and justify. [2]`),
    D(S`(a) Three vectors give at most 3 pivots in a \(4\times3\) matrix, so some row has no pivot. (b) \(\vec u_1,\vec u_2\) are independent, so the span is 2-dimensional exactly when \(\vec u_3=a\vec u_1+b\vec u_2=(a,\ b,\ 2a+b,\ a-b)\): \(a=1\), \(b=k\), entry 4 \(1-k\) ✓, entry 3: \(2+k=k^2\Rightarrow(k-2)(k+1)=0\): \(k=2\) or \(k=-1\). (c) \(\vec u_3=(1,0,0,1)\). Find \(\vec y\) orthogonal to all three: ${stepsLine([...U2, u3(0)].map((u) => [...u, 0]))} \(\vec y=t(-1,1,0,1)\): equation \(-x_1+x_2+x_4=0\). Check: \(-1+0+1=0\), \(0+1-1=0\), \(-1+0+1=0\) ✓. (d) Any vector off the hyperplane, e.g. \(\vec e_1\): \(-1+0+0=-1\ne0\), so \(\vec e_1\notin\) span and the four are independent — 4 independent vectors in \(\mathbb R^4\) form a basis.`),
    pic([...U2, [1, "k", "k²", "1−k"]], "[u₁ u₂ u₃]")),
  W(7, 10, D(S`\(\mathcal B=\{${Bv.map(vt).join(",\\ ")}\}\) and \(\mathcal C=\{${Cv.map(vt).join(",\\ ")}\}\). (a) Show that \(\mathcal B\) is a basis of \(\mathbb R^3\). [2] (b) If \([\vec x]_{\mathcal B}=(2,-1,1)\), find \(\vec x\). [1] (c) Find the matrix \(P\) with \([\vec x]_{\mathcal C}=P[\vec x]_{\mathcal B}\) by reducing \([\,C\mid B\,]\). [4] (d) Use \(P\) to find \([\vec x]_{\mathcal C}\) for the \(\vec x\) of (b), and check it directly. [3]`),
    D(S`(a) ${stepsLine(T(Bv), { aug: false })} Three pivots: independent, so a basis of \(\mathbb R^3\). (b) \(\vec x=2${vt(Bv[0])}-${vt(Bv[1])}+${vt(Bv[2])}=${vt(x)}\). (c) ${stepsLine(CB, { aug: false, cols: 3 })} The right half is \(P=${M(P.map((r) => r.map(fr)))}\) (column \(j\) is \([\vec b_j]_{\mathcal C}\)). (d) \([\vec x]_{\mathcal C}=P${M(xB.map((t) => [t]))}=${M(xC.map((t) => [fr(t)]))}\). Check: \(${xC.map((c, i) => `${i && c >= 0 ? "+" : ""}${fr(c)}${vt(Cv[i])}`).join("")}=${vt(comb(xC, Cv).map((t) => +t.toFixed(9)))}=\vec x\) ✓.`),
    F.row([[T(Cv), { label: "C" }], "|", [T(Bv), { label: "B" }]])),
];
