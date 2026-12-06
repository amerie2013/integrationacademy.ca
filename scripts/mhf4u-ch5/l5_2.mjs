// MHF4U 5.2 — Graphs of Reciprocal Trigonometric Functions: csc x, sec x and cot x sketched from sin, cos and tan
import { intro, section, keyIdea, widget, examples, practice, wrapUp, watchOut, table, q, num, choice, hard, plane, form } from "./lib.mjs";
import { mt } from "../mhf4u-ch6/extab.mjs";
import { PI } from "./trigfig.mjs";

export const TITLE = "5.2 Graphs of Reciprocal Trigonometric Functions";
export const ID = "4b9c719d-17fc-4060-bd0e-2f0c9277c2c8";

const S = String.raw;
const lab = (x, y, label, color = "blue") => ({ x, y, label, color });
/** curve pieces of 1/g on [a, b] split at the asymptotes `poles` */
const pieces = (f, poles, a, b, color = "violet") => { const cuts = [a, ...poles.filter((p) => p > a && p < b).sort((u, v) => u - v), b]; return cuts.slice(0, -1).map((l, i) => ({ f, a: i === 0 ? l : l + 0.03, b: i === cuts.length - 2 ? cuts[i + 1] : cuts[i + 1] - 0.03, color })); };
const mult = (s, off, a, b) => { const out = []; for (let n = -8; n <= 8; n++) { const x = off + n * s; if (x > a && x < b) out.push(x); } return out; };
const piLab = (x) => { const q = Math.round((x / Math.PI) * 2 * 1000) / 1000; if (!Number.isInteger(q)) return "x = " + String(Math.round(x * 100) / 100).replace(/-/g, "−"); const n = q % 2 === 0 ? q / 2 : q, d = q % 2 === 0 ? 1 : 2; const s = n === 0 ? "0" : (Math.abs(n) === 1 ? "" : Math.abs(n)) + "π" + (d === 2 ? "/2" : ""); return "x = " + (n < 0 ? "−" : "") + s; };
const fig = (f, base, poles, view, points = []) => plane({ view, curves: [...(base ? [{ f: base, color: "green", ...(view.baseLabel ? { label: view.baseLabel } : {}) }] : []), ...pieces(f, poles, view.xmin, view.xmax).map((c, i, arr) => (view.label && i === arr.length - 1 ? { ...c, label: view.label } : c))], vlines: poles.filter((x) => x > view.xmin && x < view.xmax).map((x) => ({ x, color: "red", dash: true, label: piLab(x) })), points, step: { x: 1, y: 1 }, xlabel: "x (rad)" });
const V = { xmin: -6.5, xmax: 6.5, ymin: -5, ymax: 5 };
const csc = (x) => 1 / Math.sin(x), sec = (x) => 1 / Math.cos(x), cot = (x) => 1 / Math.tan(x);
export const blocks = () => [
  intro({
    icon: "🔁",
    title: "Graphs of Reciprocal Trigonometric Functions",
    overview: S`You sketched reciprocals of lines and parabolas in chapter 3. The same reasoning works here. Wherever \(\sin x=0\), \(\csc x=\frac1{\sin x}\) has a vertical asymptote. Wherever \(\sin x=\pm1\), the two graphs touch, and those points stay fixed. Each hump of the sine wave becomes a U-shaped branch of the cosecant.`,
    goals: [
      "sketch \\(\\csc x\\), \\(\\sec x\\) and \\(\\cot x\\) from their reciprocals;",
      "state period, domain, range and asymptotes;",
      "find the turning points of csc and sec;",
      "give intervals of increase and decrease;",
      "use the graphs to solve simple equations.",
    ],
    curriculum: "B2.3 (sketch and describe the graphs of the reciprocal trigonometric functions)",
    prior: [
      [S`Where is \(\sin x=0\) on \([0,2\pi]\)?`, S`\(0,\ \pi,\ 2\pi\).`],
      [S`\(\sec\frac\pi3\)?`, S`\(2\).`],
      [S`What happens to \(\frac1y\) when \(y\) is near 0?`, S`It grows without bound.`],
    ],
    words: [
      ["Cosecant", "\\(\\csc x=\\frac1{\\sin x}\\)", ""],
      ["Secant", "\\(\\sec x=\\frac1{\\cos x}\\)", ""],
      ["Cotangent", "\\(\\cot x=\\frac{\\cos x}{\\sin x}\\)", ""],
      ["Invariant point", "where the function equals ±1", ""],
    ],
  }),

  section("📌 The three graphs", S`
  ${table(["Feature", "y = csc x", "y = sec x", "y = cot x"], [
    ["period", "2π", "2π", "π"],
    ["asymptotes", "x = nπ", "x = π/2 + nπ", "x = nπ"],
    ["range", "|y| ≥ 1", "|y| ≥ 1", "all real numbers"],
    ["zeros", "none", "none", "x = π/2 + nπ"],
    ["symmetry", "odd", "even", "odd"],
  ])}
  ${fig(csc, Math.sin, mult(PI, 0, -6.5, 6.5), { ...V, label: "y = csc x", baseLabel: "y = sin x" })}
  ${keyIdea(S`To sketch \(\csc x\): (1) draw \(\sin x\) lightly; (2) draw asymptotes at its zeros; (3) mark the points where \(\sin x=\pm1\); (4) draw a U-shaped branch from each of those points, opening away from the axis.`)}`),

  section("📌 Explore", S`<p>Use the explorer to review sin, cos and tan. For each, imagine flipping the y-values: a value of 0.5 becomes 2, and a value of 0 becomes an asymptote.</p>`),

  widget("ibTrigGraph", { init: 0 }),

  section("📌 Secant and cotangent", S`
  ${fig(sec, Math.cos, mult(PI, PI / 2, -6.5, 6.5), { ...V, label: "y = sec x", baseLabel: "y = cos x" })}
  ${fig(cot, null, mult(PI, 0, -6.5, 6.5), { ...V, label: "y = cot x" })}
  ${watchOut([
    "csc and sec never take values strictly between −1 and 1.",
    "cot x has asymptotes where tan x = 0, and zeros where tan x has asymptotes.",
    "A maximum of sine is a minimum of cosecant, on the same branch.",
    "State increase and decrease separately on each branch.",
    "Reciprocal is not inverse: csc x is not sin⁻¹x.",
  ])}`),

  examples([
    ["Cosecant from sine", S`List the asymptotes and turning points of \(y=\csc x\) on \([0,2\pi]\).`,
      [form(S`To read the graph, we use the <b>reciprocal form</b> \(y=\dfrac1{f(x)}\) with \(f(x)=\sin x\): zeros of \(f\) give asymptotes, and \(f=\pm1\) gives the turning points.`),
        S`<b>Rule.</b> \(\csc x=\frac1{\sin x}\), so read everything from the sine curve.`,
        S`<b>Asymptotes.</b> \(\sin x=0\) at \(x=0,\ \pi,\ 2\pi\), and \(\frac10\) has no value.`,
        S`<b>Local min.</b> \(\sin\frac\pi2=1\) is the largest sine, so its reciprocal is the smallest on that branch: \(\left(\frac\pi2,1\right)\).`,
        S`<b>Local max.</b> \(\sin\frac{3\pi}2=-1\) gives \(\left(\frac{3\pi}2,-1\right)\) on the lower branch.`,
        S`<b>Table.</b> Each cosecant value is \(1\) divided by the sine in the same row. ${mt([S`\(x\)`, S`\(\sin x\)`, S`\(\csc x\)`], [[S`\(\frac\pi6\)`, S`\(0.5\)`, S`\(2\)`], [S`\(\frac\pi2\)`, S`\(1\)`, S`\(1\)`], [S`\(\frac{5\pi}6\)`, S`\(0.5\)`, S`\(2\)`], [S`\(\pi\)`, S`\(0\)`, "none"], [S`\(\frac{7\pi}6\)`, S`\(-0.5\)`, S`\(-2\)`], [S`\(\frac{3\pi}2\)`, S`\(-1\)`, S`\(-1\)`]], 2)}`,
        S`<b>Check.</b> \(\csc\frac\pi6=2>1\), so the upper branch stays above its min ✓`],
      S`asymptotes \(0,\pi,2\pi\); \(\left(\frac\pi2,1\right)\), \(\left(\frac{3\pi}2,-1\right)\)`,
      fig(csc, Math.sin, [0, PI, 2 * PI], { xmin: -0.5, xmax: 7, ymin: -5, ymax: 5, label: "y = csc x", baseLabel: "y = sin x" }, [lab(PI / 2, 1, "(π/2, 1)"), lab((3 * PI) / 2, -1, "(3π/2, −1)")])],
    ["Secant from cosine", S`State the domain and range of \(y=\sec x\).`,
      [form(S`To find them, we use the <b>reciprocal form</b> \(\sec x=\dfrac1{\cos x}\): the domain loses the zeros of \(\cos x\), and since \(|\cos x|\le1\), the reciprocal has \(|\sec x|\ge1\).`),
        S`<b>Rule.</b> \(\sec x=\frac1{\cos x}\).`,
        S`<b>Domain.</b> \(\cos x=0\) at \(x=\frac\pi2+n\pi\), and these inputs are excluded.`,
        S`<b>Range.</b> \(0\lt|\cos x|\le1\). The reciprocal of a size at most 1 is at least 1, so \(|\sec x|\ge1\).`,
        S`<b>Table.</b> ${mt([S`\(x\)`, S`\(\cos x\)`, S`\(\sec x\)`], [[S`\(0\)`, S`\(1\)`, S`\(1\)`], [S`\(\frac\pi3\)`, S`\(0.5\)`, S`\(2\)`], [S`\(\frac\pi2\)`, S`\(0\)`, "none"], [S`\(\frac{2\pi}3\)`, S`\(-0.5\)`, S`\(-2\)`], [S`\(\pi\)`, S`\(-1\)`, S`\(-1\)`]], 2)}`,
        S`<b>Check.</b> \(\sec0=1\) and \(\sec\pi=-1\) are the closest values to 0, and \(\sec\frac\pi3=2\) ✓`],
      S`\(x\ne\frac\pi2+n\pi\); \(y\le-1\) or \(y\ge1\)`,
      fig(sec, Math.cos, mult(PI, PI / 2, -6.5, 6.5), { ...V, label: "y = sec x", baseLabel: "y = cos x" }, [lab(0, 1, "(0, 1)")])],
    ["Cotangent", S`State the zeros and asymptotes of \(y=\cot x\) on \((0,\pi)\) and describe its behaviour.`,
      [form(S`To find them, we put cotangent in the <b>quotient form</b> \(\cot x=\dfrac{\cos x}{\sin x}\): a zero denominator gives an asymptote, and a zero numerator gives a zero.`),
        S`<b>Rule.</b> \(\cot x=\dfrac{\cos x}{\sin x}\).`,
        S`<b>Asymptotes.</b> \(\sin x=0\) at the ends of the interval: \(0\) and \(\pi\).`,
        S`<b>Zero.</b> \(\cos x=0\) at \(x=\frac\pi2\).`,
        S`<b>Behaviour.</b> Near 0, it is large and positive. Near \(\pi\), it is large and negative. It decreases throughout.`,
        S`<b>Table.</b> ${mt([S`\(x\)`, S`\(\cos x\)`, S`\(\sin x\)`, S`\(\cot x\)`], [[S`\(\frac\pi6\)`, S`\(0.866\)`, S`\(0.5\)`, S`\(1.732\)`], [S`\(\frac\pi4\)`, S`\(0.707\)`, S`\(0.707\)`, S`\(1\)`], [S`\(\frac\pi2\)`, S`\(0\)`, S`\(1\)`, S`\(0\)`], [S`\(\frac{3\pi}4\)`, S`\(-0.707\)`, S`\(0.707\)`, S`\(-1\)`], [S`\(\frac{5\pi}6\)`, S`\(-0.866\)`, S`\(0.5\)`, S`\(-1.732\)`]], 3)}`,
        S`<b>Check.</b> \(\cot\frac\pi4=1\), \(\cot\frac\pi2=0\), \(\cot\frac{3\pi}4=-1\): falling ✓`],
      S`zero \(\frac\pi2\); decreasing on \((0,\pi)\)`,
      fig(cot, null, [0, PI], { xmin: -0.5, xmax: 3.6, ymin: -5, ymax: 5, label: "y = cot x" }, [lab(PI / 2, 0, "π/2")])],
    ["Increase and decrease", S`On \(\left(0,\pi\right)\), where does \(y=\csc x\) decrease and increase?`,
      [form(S`To decide, we use the <b>reciprocal form</b> \(\csc x=\dfrac1{\sin x}\) and the direction of \(\sin x\) on each piece of \((0,\pi)\).`),
        S`<b>Rule.</b> For positive values, a reciprocal moves the opposite way: as the value grows, its reciprocal shrinks. On \((0,\pi)\), sine is positive.`,
        S`<b>Left part.</b> \(\sin x\) rises on \(\left(0,\frac\pi2\right)\), so \(\csc x\) falls there.`,
        S`<b>Right part.</b> \(\sin x\) falls on \(\left(\frac\pi2,\pi\right)\), so \(\csc x\) rises there.`,
        S`<b>Table.</b> As \(\sin x\) rises, \(\csc x\) falls, and the other way round. ${mt([S`\(x\)`, S`\(\frac\pi6\)`, S`\(\frac\pi3\)`, S`\(\frac\pi2\)`, S`\(\frac{2\pi}3\)`, S`\(\frac{5\pi}6\)`], [[S`\(\sin x\)`, S`\(0.5\)`, S`\(0.866\)`, S`\(1\)`, S`\(0.866\)`, S`\(0.5\)`], [S`\(\csc x\)`, S`\(2\)`, S`\(1.155\)`, S`\(1\)`, S`\(1.155\)`, S`\(2\)`]])}`,
        S`<b>Check.</b> \(\csc\frac\pi6=2\), \(\csc\frac\pi2=1\), \(\csc\frac{5\pi}6=2\): down and then up ✓`],
      S`decreasing on \(\left(0,\frac\pi2\right)\); increasing on \(\left(\frac\pi2,\pi\right)\)`,
      fig(csc, Math.sin, [0, PI], { xmin: -0.5, xmax: 3.6, ymin: -1, ymax: 5, label: "y = csc x", baseLabel: "y = sin x" }, [lab(PI / 2, 1, "(π/2, 1)"), lab(PI / 6, 2, "(π/6, 2)"), lab((5 * PI) / 6, 2, "(5π/6, 2)")])],
    ["A vertical stretch", S`Describe \(y=2\sec x\) and state its range.`,
      [form(S`To describe it, we put it in the <b>form</b> \(y=a\sec x\) with \(a=2\), that is \(y=\dfrac{2}{\cos x}\): a vertical stretch by \(a\), with the asymptotes unchanged.`),
        S`<b>Transformation.</b> Multiplying by 2 stretches \(\sec x\) vertically by 2.`,
        S`<b>Asymptotes.</b> They occur where \(\cos x=0\), and the stretch does not change those inputs.`,
        S`<b>Range.</b> \(|\sec x|\ge1\) becomes \(|y|\ge2\).`,
        S`<b>Table.</b> ${mt([S`\(x\)`, S`\(2\cos x\)`, S`\(2\sec x\)`], [[S`\(0\)`, S`\(2\)`, S`\(2\)`], [S`\(\frac\pi3\)`, S`\(1\)`, S`\(4\)`], [S`\(\frac\pi2\)`, S`\(0\)`, "none"], [S`\(\pi\)`, S`\(-2\)`, S`\(-2\)`]], 2)}`,
        S`<b>Check.</b> \(2\sec0=2\) and \(2\sec\pi=-2\), the closest values to 0 ✓`],
      S`\(y\le-2\) or \(y\ge2\)`,
      fig((x) => 2 / Math.cos(x), (x) => 2 * Math.cos(x), mult(PI, PI / 2, -6.5, 6.5), { xmin: -6.5, xmax: 6.5, ymin: -6, ymax: 6, label: "y = 2 sec x", baseLabel: "y = 2 cos x" })],
  ]),

  practice([
    q("period", S`What is the period of \(y=\cot x\)? (2 decimals)`, num(3.14, 0.01),
      "Same as tangent.", [S`\(\pi\).`], S`\(3.14\)`),
    q("asymptotes", S`How many asymptotes does \(y=\sec x\) have on \([0,2\pi]\)?`, num(2),
      "Where cos x = 0.", [S`\(\frac\pi2,\ \frac{3\pi}2\).`], S`\(2\)`),
    q("value", S`What is the local minimum value of \(y=\csc x\) on \((0,\pi)\)?`, num(1),
      "Where sin x is largest.", [S`\(\csc\frac\pi2=1\).`], S`\(1\)`),
    q("range", S`Which value is NOT in the range of \(y=\sec x\)?`, choice([S`\(0.5\)`, S`\(1\)`, S`\(-1\)`, S`\(2\)`], 0),
      "|sec x| ≥ 1.", [S`\(0.5\) is between \(-1\) and \(1\).`], S`\(0.5\)`),
    q("zeros", S`How many zeros does \(y=\csc x\) have?`, num(0),
      "The numerator is 1.", [S`It is never 0.`], S`\(0\)`),
  ]),

  ...hard([
    ["A horizontal compression", S`State the period, asymptotes on \([0,2\pi]\), and range of \(y=\csc2x\).`,
      [form(S`To analyse it, we use the <b>reciprocal form</b> \(y=\dfrac1{\sin(kx)}\) with \(k=2\): the period is \(\frac{2\pi}{k}\), and the asymptotes are where \(\sin(kx)=0\).`),
        S`<b>Period.</b> \(\sin2x\) has period \(\frac{2\pi}{k}=\frac{2\pi}2=\pi\), and so does its reciprocal \(\csc2x\).`,
        S`<b>Asymptotes.</b> \(\sin\theta=0\) when \(\theta=n\pi\). With \(\theta=2x\): \(2x=n\pi\), so \(x=\frac{n\pi}2\). On \([0,2\pi]\): \(0,\ \frac\pi2,\ \pi,\ \frac{3\pi}2,\ 2\pi\), five asymptotes.`,
        S`<b>Range.</b> A horizontal compression does not change outputs: \(-1\le\sin2x\le1\), so \(|\csc2x|\ge1\), that is \(y\le-1\) or \(y\ge1\).`],
      S`period \(\pi\); five asymptotes; \(|y|\ge1\)`,
      fig((x) => 1 / Math.sin(2 * x), (x) => Math.sin(2 * x), mult(PI / 2, 0, -0.5, 6.5), { xmin: -0.5, xmax: 6.5, ymin: -5, ymax: 5, label: "y = csc 2x", baseLabel: "y = sin 2x" })],
    ["Solving with a reciprocal", S`Solve \(\sec x=2\) on \([0,2\pi]\), and show the solutions on the graph.`,
      [form(S`To solve this, we put it in the <b>form</b> \(\cos x=c\) (a basic ratio alone) by taking reciprocals, then use the reference angle and the quadrants where \(\cos x\) has the sign of \(c\).`),
        S`<b>Put it in the form.</b> \(\sec x=\dfrac1{\cos x}=2\), so taking reciprocals, \(\cos x=\frac12\).`,
        S`<b>Reference angle.</b> \(\cos\frac\pi3=\frac12\), so the reference angle is \(\frac\pi3\).`,
        S`<b>Quadrants.</b> \(\cos x>0\) in Q1 and Q4: \(x=\frac\pi3\) and \(x=2\pi-\frac\pi3=\frac{5\pi}3\).`,
        S`<b>Check.</b> \(\sec\frac{5\pi}3=\dfrac1{\cos\frac{5\pi}3}=\dfrac1{1/2}=2\) ✓. On the graph, the line \(y=2\) touches the two upward branches of \(\sec x\) at these \(x\)-values.`],
      S`\(x=\frac\pi3,\ \frac{5\pi}3\)`,
      plane({ view: { xmin: -0.5, xmax: 7, ymin: -5, ymax: 5 }, curves: [...pieces(sec, [PI / 2, (3 * PI) / 2], -0.5, 7).map((c, i, arr) => (i === arr.length - 1 ? { ...c, label: "y = sec x" } : c)), { f: () => 2, color: "green", label: "y = 2" }], points: [lab(PI / 3, 2, "π/3"), lab((5 * PI) / 3, 2, "5π/3")], step: { x: 1, y: 1 }, xlabel: "x (rad)" })],
  ], [
    q("hard", S`How many solutions does \(\csc x=3\) have on \([0,4\pi]\)?`, num(4),
      "Two per full cycle.", [S`\(\sin x=\frac13\) twice per cycle.`], S`\(4\)`),
    q("hard", S`What is the period of \(y=\sec3x\)? (2 decimals)`, num(2.09, 0.01),
      "2π/3.", [S`\(\frac{2\pi}3\).`], S`\(2.09\)`),
    q("hard", S`Evaluate \(\csc^2\dfrac\pi4-\cot^2\dfrac\pi4\).`, num(1),
      "Pythagorean identity.", [S`\(2-1\).`], S`\(1\)`),
  ]),

  wrapUp({
    qas: [
      ["Why are there no zeros for csc and sec?", "The reciprocal of a number can never be 0."],
      ["Why are the branches U-shaped?", "As sine rises to 1 and falls away, its reciprocal falls to 1 and rises away."],
      ["Do the periods change?", "No: a reciprocal repeats whenever the original does."],
      ["What about cot x?", "It is the reciprocal of tan x, so it has zeros at tan's asymptotes and asymptotes at tan's zeros."],
      ["How do I enter csc on a calculator?", "As 1/sin(x), in radian mode."],
    ],
    summary: [
      "Zeros of the original become asymptotes.",
      "Points with value ±1 are invariant.",
      "csc x and sec x: period 2π, range |y| ≥ 1.",
      "cot x: period π, range all reals.",
    ],
    next: "5.3 transforms sine and cosine in radians.",
  }),
];
