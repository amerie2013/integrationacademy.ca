// MHF4U 5.1 — Graphs of Sine, Cosine and Tangent (NEW): key features in radians, intervals of increase and decrease,
// asymptotes of tangent, and rates of change on the curves
import { intro, section, keyIdea, widget, examples, practice, wrapUp, watchOut, table, q, num, choice, hard, plane, form } from "./lib.mjs";
import { mt } from "../mhf4u-ch6/extab.mjs";
import { TG, PI } from "./trigfig.mjs";
import { tv } from "../mcr3u-extables.mjs";

export const TITLE = "5.1 Graphs of Sine, Cosine and Tangent";
export const ID = "6d4f0005-0001-4001-8001-000000000501";

const S = String.raw;
const W = { xmin: -6.5, xmax: 6.5, ymin: -2, ymax: 2 };
const lab = (x, y, label, color = "blue") => ({ x, y, label, color });
const tanPieces = (a, b) => { const out = []; for (let n = -4; n <= 4; n++) { const c = n * PI, l = Math.max(a, c - PI / 2 + 0.02), r = Math.min(b, c + PI / 2 - 0.02); if (l < r) out.push({ f: Math.tan, a: l, b: r, color: "violet" }); } return out; };
const piLab = (x) => { const q = Math.round((x / Math.PI) * 2 * 1000) / 1000; if (!Number.isInteger(q)) return "x = " + String(Math.round(x * 100) / 100).replace(/-/g, "−"); const n = q % 2 === 0 ? q / 2 : q, d = q % 2 === 0 ? 1 : 2; const s = n === 0 ? "0" : (Math.abs(n) === 1 ? "" : Math.abs(n)) + "π" + (d === 2 ? "/2" : ""); return "x = " + (n < 0 ? "−" : "") + s; };
const tanFig = (view, points = []) => plane({ view, curves: tanPieces(view.xmin, view.xmax).map((c, i, arr) => (view.label && i === arr.length - 1 ? { ...c, label: view.label } : c)), vlines: [-3, -1, 1, 3].map((k) => k * PI / 2).filter((x) => x > view.xmin && x < view.xmax).map((x) => ({ x, color: "red", dash: true, label: piLab(x) })), points, step: { x: 1, y: 1 }, xlabel: "x (rad)" });
export const blocks = () => [
  intro({
    icon: "🌊",
    title: "Graphs of Sine, Cosine and Tangent",
    overview: S`Unwrap the unit circle along the x-axis and the height of the moving point draws the sine wave. Its x-coordinate draws the cosine wave. Their ratio, tangent, has a very different shape: it repeats every \(\pi\) and has vertical asymptotes wherever cosine is 0. In this lesson the x-axis is in radians, as it will be from now on.`,
    goals: [
      "sketch \\(y=\\sin x\\), \\(y=\\cos x\\) and \\(y=\\tan x\\) in radians;",
      "state period, amplitude, domain, range, intercepts and asymptotes;",
      "give intervals of increase and decrease;",
      "use a graph to count solutions of an equation;",
      "compare average and instantaneous rates of change on the curves.",
    ],
    curriculum: "B2.1 (sketch sin x, cos x and tan x in radians), B2.2 (key properties)",
    prior: [
      [S`\(\sin\frac\pi2\)?`, S`\(1\).`],
      [S`\(\cos\pi\)?`, S`\(-1\).`],
      [S`Why is \(\tan\frac\pi2\) not defined?`, S`\(\cos\frac\pi2=0\).`],
    ],
    words: [
      ["Period", "the length of one full cycle", "\\(2\\pi\\) for sine"],
      ["Amplitude", "half the distance between max and min", "1 for sine"],
      ["Periodic function", "repeats its values at regular intervals", ""],
      ["Asymptote of tan", "where cos x = 0", "\\(x=\\frac\\pi2+n\\pi\\)"],
    ],
  }),

  section("📌 Comparing the three", S`
  ${table(["Feature", "y = sin x", "y = cos x", "y = tan x"], [
    ["period", "2π", "2π", "π"],
    ["amplitude", "1", "1", "none"],
    ["range", "[−1, 1]", "[−1, 1]", "all real numbers"],
    ["zeros", "nπ", "π/2 + nπ", "nπ"],
    ["max", "1 at π/2 + 2nπ", "1 at 2nπ", "none"],
    ["asymptotes", "none", "none", "x = π/2 + nπ"],
  ])}
  ${plane(TG([[Math.sin, "violet", "y = sin x"], [Math.cos, "green", "y = cos x"]], W, [lab(PI / 2, 1, "π/2"), lab(PI, 0, "π"), lab(2 * PI, 0, "2π")]), "sin x (violet) and cos x (green) on a radian axis.")}
  ${keyIdea(S`Learn five key points for one cycle: \(0,\ \frac\pi2,\ \pi,\ \frac{3\pi}2,\ 2\pi\). Sine goes \(0,1,0,-1,0\). Cosine goes \(1,0,-1,0,1\). Tangent is built from \(\tan x=\frac{\sin x}{\cos x}\).`)}`),

  section("📌 Explore", S`<p>Switch between sin, cos and tan. Read the period, range and zeros from each curve, and see how the zeros of cosine become the asymptotes of tangent.</p>`),

  widget("ibTrigGraph", { init: 2 }),

  section("📌 Tangent", S`
  ${tanFig({ xmin: -6.5, xmax: 6.5, ymin: -5, ymax: 5, label: "y = tan x" })}
  ${watchOut([
    "Tangent's period is π, not 2π.",
    "Tangent increases on each interval, but it is not increasing on its whole domain.",
    "Use radians on the axis: mark π/2 ≈ 1.57, π ≈ 3.14, 2π ≈ 6.28.",
    "Do not join the branches of tangent across an asymptote.",
    "Sine is odd and cosine is even: compare both sides of the y-axis.",
  ])}`),

  examples([
    ["Reading sine", S`For \(y=\sin x\) on \([0,2\pi]\), list the zeros, the maximum and minimum points, and the intervals of increase.`,
      [form(S`To read the graph, we use the <b>unit-circle form</b>: the point at angle \(x\) on the unit circle is \((\cos x,\sin x)\). So \(\sin x\) is its height, and the quarter turns \(0,\frac\pi2,\pi,\frac{3\pi}2,2\pi\) give the key points.`),
        S`<b>Meaning.</b> \(\sin x\) is the height of the point on the unit circle at angle \(x\). So read heights around one turn.`,
        S`<b>Table.</b> ${tv(["\\(x\\)", "\\(0\\)", "\\(\\frac\\pi2\\)", "\\(\\pi\\)", "\\(\\frac{3\\pi}2\\)", "\\(2\\pi\\)"], ["\\(\\sin x\\)", "\\(0\\)", "\\(1\\)", "\\(0\\)", "\\(-1\\)", "\\(0\\)"])}`,
        S`<b>Zeros.</b> The height is 0 at \(0,\ \pi,\ 2\pi\).`,
        S`<b>Extremes.</b> Max \(\left(\frac\pi2,1\right)\) and min \(\left(\frac{3\pi}2,-1\right)\).`,
        S`<b>Increasing.</b> The curve rises up to the max and again after the min.`,
        S`<b>Check.</b> \(\sin\frac\pi6=\frac12\) and \(\sin\frac\pi3\approx0.87\): rising in the first interval ✓`],
      S`increasing on \(\left[0,\frac\pi2\right)\) and \(\left(\frac{3\pi}2,2\pi\right]\)`,
      plane(TG([[Math.sin, "violet", "y = sin x"]], { xmin: -0.5, xmax: 7, ymin: -2, ymax: 2 }, [lab(PI / 2, 1, "(π/2, 1)"), lab((3 * PI) / 2, -1, "(3π/2, −1)", "red")]))],
    ["Reading cosine", S`For \(y=\cos x\) on \([0,2\pi]\), state where it is decreasing and where \(\cos x\lt0\).`,
      [form(S`To read the graph, we use the <b>unit-circle form</b> \((\cos x,\sin x)\): \(\cos x\) is the horizontal coordinate, negative on the left half of the circle (Q2 and Q3).`),
        S`<b>Meaning.</b> \(\cos x\) is the x-coordinate of the point on the unit circle.`,
        S`<b>Table.</b> ${tv(["\\(x\\)", "\\(0\\)", "\\(\\frac\\pi2\\)", "\\(\\pi\\)", "\\(\\frac{3\\pi}2\\)", "\\(2\\pi\\)"], ["\\(\\cos x\\)", "\\(1\\)", "\\(0\\)", "\\(-1\\)", "\\(0\\)", "\\(1\\)"])}`,
        S`<b>Decreasing.</b> It falls from \(1\) at \(x=0\) to \(-1\) at \(x=\pi\).`,
        S`<b>Negative.</b> It is below the axis between its zeros \(\frac\pi2\) and \(\frac{3\pi}2\), which are Q2 and Q3.`,
        S`<b>Check.</b> \(\cos\pi=-1\lt0\), and \(\pi\) lies in that interval ✓`],
      S`decreasing on \((0,\pi)\); negative on \(\left(\frac\pi2,\frac{3\pi}2\right)\)`,
      plane(TG([[Math.cos, "green", "y = cos x"]], { xmin: -0.5, xmax: 7, ymin: -2, ymax: 2 }, [lab(PI / 2, 0, "π/2"), lab((3 * PI) / 2, 0, "3π/2")]))],
    ["Tangent's asymptotes", S`State the asymptotes and zeros of \(y=\tan x\) on \([-\pi,\pi]\).`,
      [form(S`To find them, we put tangent in the <b>quotient form</b> \(\tan x=\dfrac{\sin x}{\cos x}\): a zero denominator gives a vertical asymptote, and a zero numerator gives a zero.`),
        S`<b>Rule.</b> \(\tan x=\dfrac{\sin x}{\cos x}\).`,
        S`<b>Asymptotes.</b> A zero denominator gives no value: \(\cos x=0\) at \(x=\pm\frac\pi2\).`,
        S`<b>Zeros.</b> A zero numerator gives 0: \(\sin x=0\) at \(x=-\pi,\ 0,\ \pi\).`,
        S`<b>Spacing.</b> Zeros are \(\pi\) apart, which matches tangent's period.`,
        S`<b>Table.</b> Tangent is sine divided by cosine; where cosine is \(0\) there is no value. ${mt([S`\(x\)`, S`\(\sin x\)`, S`\(\cos x\)`, S`\(\tan x\)`], [[S`\(-\frac\pi2\)`, S`\(-1\)`, S`\(0\)`, "none"], [S`\(-\frac\pi4\)`, S`\(-0.707\)`, S`\(0.707\)`, S`\(-1\)`], [S`\(0\)`, S`\(0\)`, S`\(1\)`, S`\(0\)`], [S`\(\frac\pi4\)`, S`\(0.707\)`, S`\(0.707\)`, S`\(1\)`], [S`\(\frac\pi2\)`, S`\(1\)`, S`\(0\)`, "none"]], 3)}`,
        S`<b>Check.</b> \(\tan\frac\pi4=1\), between the zero at 0 and the asymptote at \(\frac\pi2\) ✓`],
      S`asymptotes \(x=\pm\frac\pi2\); zeros \(-\pi,\ 0,\ \pi\)`,
      tanFig({ xmin: -3.5, xmax: 3.5, ymin: -5, ymax: 5, label: "y = tan x" }, [lab(PI / 4, 1, "(π/4, 1)")])],
    ["Where the curves meet", S`Use the graphs to find where \(\sin x=\cos x\) on \([0,2\pi]\).`,
      [form(S`To solve this, we put it in the <b>form</b> \(\tan x=c\) (one ratio alone), then use the reference angle and the quadrants where \(\tan x\) has the sign of \(c\).`),
        S`<b>Put it in the form.</b> At a crossing, \(\cos x\ne0\), because sine and cosine are never 0 together. Divide: \(\tan x=1\).`,
        S`<b>First crossing.</b> \(\tan\frac\pi4=1\), so \(x=\frac\pi4\).`,
        S`<b>Second crossing.</b> Tangent has period \(\pi\): \(x=\frac\pi4+\pi=\frac{5\pi}4\).`,
        S`<b>Table.</b> ${mt([S`\(x\)`, S`\(\sin x\)`, S`\(\cos x\)`, "equal?"], [[S`\(0\)`, S`\(0\)`, S`\(1\)`, "no"], [S`\(\frac\pi4\)`, S`\(0.707\)`, S`\(0.707\)`, "yes"], [S`\(\pi\)`, S`\(0\)`, S`\(-1\)`, "no"], [S`\(\frac{5\pi}4\)`, S`\(-0.707\)`, S`\(-0.707\)`, "yes"]], 3)}`,
        S`<b>Check.</b> At \(\frac{5\pi}4\), both equal \(-\frac{\sqrt2}2\) ✓`],
      S`\(x=\frac\pi4,\ \frac{5\pi}4\)`,
      plane(TG([[Math.sin, "violet", "y = sin x"], [Math.cos, "green", "y = cos x"]], { xmin: -0.5, xmax: 7, ymin: -2, ymax: 2 }, [lab(PI / 4, Math.SQRT1_2, "π/4"), lab((5 * PI) / 4, -Math.SQRT1_2, "5π/4")]))],
    ["Average rate of change", S`Find the average rate of change of \(y=\sin x\) on \(\left[0,\frac\pi2\right]\) and on \(\left[\frac\pi2,\pi\right]\).`,
      [form(S`To find it, we use the <b>secant-slope form</b> \(\dfrac{f(x_2)-f(x_1)}{x_2-x_1}\): define the endpoints, evaluate \(f\) at each, then substitute into the whole formula at once.`),
        S`<b>Rule.</b> The average rate is the slope of the secant: \(\dfrac{y_2-y_1}{x_2-x_1}\).`,
        S`<b>First.</b> \(\sin0=0\) and \(\sin\frac\pi2=1\): \(\dfrac{1-0}{\pi/2}=\frac2\pi\approx0.64\).`,
        S`<b>Second.</b> \(\sin\frac\pi2=1\) and \(\sin\pi=0\): \(\dfrac{0-1}{\pi/2}=-\frac2\pi\approx-0.64\).`,
        S`<b>Table.</b> ${mt(["interval", S`\(\Delta y\)`, S`\(\Delta x\)`, "average rate"], [[S`\(\left[0,\frac\pi2\right]\)`, S`\(1\)`, S`\(\frac\pi2\)`, S`\(\frac2\pi\approx0.64\)`], [S`\(\left[\frac\pi2,\pi\right]\)`, S`\(-1\)`, S`\(\frac\pi2\)`, S`\(-\frac2\pi\approx-0.64\)`]])}`,
        S`<b>Check.</b> The curve is symmetric about \(x=\frac\pi2\), so the slopes are opposites ✓`],
      S`\(\frac2\pi\) and \(-\frac2\pi\)`,
      plane(TG([[Math.sin, "violet", "y = sin x"]], { xmin: -0.5, xmax: 4, ymin: -1, ymax: 2 }, [lab(0, 0, "(0, 0)"), lab(PI / 2, 1, "(π/2, 1)"), lab(PI, 0, "(π, 0)")], { segs: [{ pts: [[0, 0], [PI / 2, 1]], color: "amber" }, { pts: [[PI / 2, 1], [PI, 0]], color: "red" }] }))],
  ]),

  practice([
    q("period", S`What is the period of \(y=\tan x\)? (2 decimals)`, num(3.14, 0.01),
      "It repeats every π.", [S`\(\pi\approx3.14\).`], S`\(3.14\)`),
    q("max", S`What is the maximum value of \(y=\cos x\)?`, num(1),
      "Read the top of the wave.", [S`\(1\).`], S`\(1\)`),
    q("zeros", S`How many zeros does \(y=\sin x\) have on \([0,2\pi]\)?`, num(3),
      "List them.", [S`\(0,\ \pi,\ 2\pi\).`], S`\(3\)`),
    q("asymptotes", S`How many asymptotes does \(y=\tan x\) have on \([0,2\pi]\)?`, num(2),
      "x = π/2 + nπ.", [S`\(\frac\pi2\) and \(\frac{3\pi}2\).`], S`\(2\)`),
    q("interval", S`On which interval is \(y=\cos x\) increasing?`, choice([S`\((\pi,2\pi)\)`, S`\((0,\pi)\)`, S`\(\left(0,\frac\pi2\right)\)`, S`\(\left(\frac\pi2,\pi\right)\)`], 0),
      "It rises from its min at π.", [S`\((\pi,2\pi)\).`], S`\((\pi,2\pi)\)`),
  ]),

  ...hard([
    ["Counting solutions", S`How many solutions does \(\sin x=0.3\) have on \([-2\pi,2\pi]\)? Explain with the graph, without solving.`,
      [form(S`To count without solving, we use the <b>intersection form</b> \(f(x)=g(x)\) with \(f(x)=\sin x\) and \(g(x)=0.3\): every crossing of the curve and the horizontal line is one solution.`),
        S`<b>Crossings per cycle.</b> One cycle of \(y=\sin x\) rises from \(-1\) to \(1\) and falls back. The line \(y=0.3\) lies strictly between \(-1\) and \(1\), so it is crossed once on the way up and once on the way down: two crossings per full cycle.`,
        S`<b>Number of cycles.</b> The period is \(2\pi\), and \([-2\pi,2\pi]\) has length \(4\pi=2\times2\pi\): exactly two full cycles.`,
        S`<b>Count.</b> \(2\) crossings per cycle \(\times\ 2\) cycles \(=4\) solutions. The endpoints do not add any, because \(\sin(\pm2\pi)=0\ne0.3\).`],
      S`\(4\) solutions`,
      plane(TG([[Math.sin, "violet", "y = sin x"], [() => 0.3, "green", "y = 0.3"]], W))],
    ["Slope at a point", S`Estimate the instantaneous rate of change of \(y=\sin x\) at \(x=0\), and of \(y=\tan x\) at \(x=\frac\pi4\), using a short interval.`,
      [form(S`To estimate an instantaneous rate, we use the <b>secant-slope form</b> \(\dfrac{f(a+h)-f(a)}{h}\) with a very short interval, \(h=0.001\).`),
        S`<b>Sine at \(x=0\).</b> Define \(a=0\), \(h=0.001\). Whole formula: \(\dfrac{\sin(0+0.001)-\sin0}{0.001}=\dfrac{0.0009999998-0}{0.001}\approx1\).`,
        S`<b>Tangent at \(x=\frac\pi4\).</b> Define \(a=\frac\pi4\), \(h=0.001\). Whole formula: \(\dfrac{\tan\left(\frac\pi4+0.001\right)-\tan\frac\pi4}{0.001}\approx\dfrac{1.002002-1}{0.001}\approx2.00\).`,
        S`<b>Check with the graphs.</b> \(y=\sin x\) leaves the origin at the same steepness as \(y=x\) (slope 1), and \(y=\tan x\) is already twice as steep at \(\frac\pi4\), where it is climbing toward its asymptote ✓`],
      S`about \(1\) and about \(2\)`,
      tanFig({ xmin: -1.4, xmax: 1.4, ymin: -3, ymax: 3, label: "y = tan x" }, [lab(PI / 4, 1, "(π/4, 1)")])],
  ], [
    q("hard", S`Find the average rate of change of \(y=\sin x\) on \(\left[0,\frac\pi6\right]\) (3 decimals).`, num(0.955, 0.002),
      "Rise over run.", [S`\(\frac{0.5}{\pi/6}=\frac3\pi\).`], S`\(0.955\)`),
    q("hard", S`Evaluate \(\tan\left(\dfrac{5\pi}4\right)\) using the period of tangent.`, num(1),
      "Subtract π.", [S`\(\tan\frac\pi4\).`], S`\(1\)`),
    q("hard", S`Find the sum of the zeros of \(y=\cos x\) on \([0,2\pi]\) (2 decimals).`, num(6.28, 0.01),
      "π/2 and 3π/2.", [S`\(2\pi\).`], S`\(6.28\)`),
  ]),

  wrapUp({
    qas: [
      ["Why is the amplitude of tangent not defined?", "It has no maximum or minimum: it takes every real value."],
      ["Why does tangent repeat every π?", "Half a turn changes both sine and cosine in sign, so their ratio stays the same."],
      ["How does this connect to the unit circle?", "Sine is the height of the moving point and cosine is its horizontal position."],
      ["Which functions have symmetry?", "Cosine is even; sine and tangent are odd."],
      ["Why are rates of change useful here?", "The slope tells how fast a wave is changing; it is largest at the axis and 0 at the peaks."],
    ],
    summary: [
      "sin and cos: period 2π, amplitude 1, range [−1, 1].",
      "tan: period π, range all reals, asymptotes at x = π/2 + nπ.",
      "Five key points set up one cycle.",
      "The slope of sin x is greatest at its zeros and 0 at its peaks.",
    ],
    next: "5.2 graphs the reciprocal functions csc, sec and cot.",
  }),
];
