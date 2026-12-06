// MHF4U 5.6 — Chapter 5 Review (NEW lesson): graphs of the six functions, sinusoids, equations and models
import { intro, section, keyIdea, widget, examples, practice, wrapUp, table, q, num, rootsT, hard, plane, form } from "./lib.mjs";
import { mt } from "../mhf4u-ch6/extab.mjs";
import { TG, PI } from "./trigfig.mjs";

export const TITLE = "5.6 Chapter 5 Review";
export const ID = "6d4f0005-0001-4001-8001-000000000506";

const S = String.raw;
const lab = (x, y, label, color = "blue") => ({ x, y, label, color });
const V = { xmin: -0.5, xmax: 7, ymin: -3, ymax: 3 };
export const blocks = () => [
  intro({
    icon: "🧩",
    title: "Chapter 5 Review — Trigonometric Functions",
    overview: S`This page pulls the chapter together before the test: each lesson's key idea on one screen, multi-step examples that combine several skills, mixed practice, a readiness checklist and a hard level. Sketch each graph before looking at the figure.`,
    goals: [
      "recall the key idea and common mistake of each lesson;",
      "sketch sine, cosine, tangent and the reciprocal functions;",
      "read and write sinusoidal equations;",
      "solve linear and quadratic trigonometric equations;",
      "solve model problems with rates of change.",
    ],
    curriculum: "B2.1–B2.7, B3.4, D1.4, D1.8 (whole chapter)",
    prior: [
      [S`Asymptotes of \(\tan x\)?`, S`\(x=\frac\pi2+n\pi\).`],
      [S`Period of \(\sin3x\)?`, S`\(\frac{2\pi}3\).`],
      [S`\(\sin x=-1\) on \([0,2\pi]\)?`, S`\(\frac{3\pi}2\).`],
    ],
    words: [
      ["Period", "2π/|k|", ""],
      ["Amplitude", "|a|", ""],
      ["Phase shift", "d, after factoring k", ""],
      ["Reference angle", "acute angle for |ratio|", ""],
    ],
  }),

  section("📌 The chapter on one page", table(["Lesson", "Key idea", "Example", "Watch out"], [
    ["5.1 sin, cos, tan", "five key points; tan has asymptotes", "tan has period π", "tan does not have an amplitude"],
    ["5.2 Reciprocals", "zeros → asymptotes; ±1 fixed", "\\(\\csc x\\ge1\\) or \\(\\le-1\\)", "reciprocal ≠ inverse"],
    ["5.3 Sinusoids", "a, k, d, c", "\\(2\\sin(3(x-\\frac\\pi6))+1\\)", "factor k first"],
    ["5.4 Equations", "isolate, reference angle, CAST", "\\(2\\sin x=1\\): \\(\\frac\\pi6,\\frac{5\\pi}6\\)", "do not divide by a ratio"],
    ["5.5 Models", "axis, amplitude, period; rates", "\\(3\\sin\\frac\\pi6t+5\\)", "use radians"],
  ])),

  section("📌 Explore", S`<p>Use the solver to check your work on the equations below.</p>`),

  widget("ibTrigEq", { init: [1, -0.35] }),

  section("📌 The big picture", keyIdea(S`A trigonometric function repeats forever, so equations have many solutions, models describe cycles, and rates of change themselves rise and fall. Start every problem by identifying the period and the axis.`)),

  examples([
    ["A full sketch", S`Sketch \(y=-3\cos\left(2\left(x-\dfrac\pi4\right)\right)+1\) and state its key features.`,
      [form(S`To sketch it, we put it in the <b>sinusoidal form</b> \(y=a\cos\big(k(x-d)\big)+c\); here \(a=-3\), \(k=2\), \(d=\frac\pi4\), \(c=1\). Amplitude \(|a|\), period \(\frac{2\pi}{|k|}\), shift \(d\), axis \(y=c\), and \(a\lt 0\) means a reflection.`),
        S`<b>Features.</b> Amplitude 3, reflected. Period \(\frac{2\pi}2=\pi\). Shift \(\frac\pi4\) right. Axis \(y=1\).`,
        S`<b>Range.</b> \(1-3\le y\le1+3\), so \([-2,4]\).`,
        S`<b>Turning points.</b> A reflected cosine starts at a min, so the min is at \(x=\frac\pi4\). The max is half a period later, at \(x=\frac{3\pi}4\).`,
        S`<b>Table of key points.</b> ${mt([S`\(x\)`, S`\(\frac\pi4\)`, S`\(\frac\pi2\)`, S`\(\frac{3\pi}4\)`, S`\(\pi\)`, S`\(\frac{5\pi}4\)`], [[S`\(2\left(x-\frac\pi4\right)\)`, S`\(0\)`, S`\(\frac\pi2\)`, S`\(\pi\)`, S`\(\frac{3\pi}2\)`, S`\(2\pi\)`], [S`\(y\)`, S`\(-2\)`, S`\(1\)`, S`\(4\)`, S`\(1\)`, S`\(-2\)`]])}`,
        S`<b>Check.</b> \(x=\frac\pi4\): \(-3\cos0+1=-2\) ✓`],
      S`min \(\left(\frac\pi4,-2\right)\), max \(\left(\frac{3\pi}4,4\right)\)`,
      plane(TG([[(x) => -3 * Math.cos(2 * (x - PI / 4)) + 1, "violet", "y = −3 cos(2(x − π/4)) + 1"]], { xmin: -1, xmax: 7, ymin: -3, ymax: 5 }, [lab(PI / 4, -2, "(π/4, −2)"), lab((3 * PI) / 4, 4, "(3π/4, 4)", "red")]))],
    ["A reciprocal", S`State the asymptotes and range of \(y=\sec\left(x-\dfrac\pi4\right)\).`,
      [form(S`To find them, we use the <b>reciprocal form</b> \(y=\dfrac1{\cos\left(x-\frac\pi4\right)}\): asymptotes where the cosine is \(0\), and \(|y|\ge1\) because \(|\cos|\le1\).`),
        S`<b>Rule.</b> Secant has asymptotes where its cosine is 0.`,
        S`<b>Equation.</b> \(\cos\left(x-\frac\pi4\right)=0\) when \(x-\frac\pi4=\frac\pi2+n\pi\).`,
        S`<b>Solve.</b> \(x=\frac{3\pi}4+n\pi\).`,
        S`<b>Range.</b> A horizontal shift does not change heights, so \(|y|\ge1\).`,
        S`<b>Table.</b> ${mt([S`\(x\)`, S`\(x-\frac\pi4\)`, S`\(\cos\left(x-\frac\pi4\right)\)`, S`\(y\)`], [[S`\(\frac\pi4\)`, S`\(0\)`, S`\(1\)`, S`\(1\)`], [S`\(\frac{3\pi}4\)`, S`\(\frac\pi2\)`, S`\(0\)`, "none"], [S`\(\frac{5\pi}4\)`, S`\(\pi\)`, S`\(-1\)`, S`\(-1\)`], [S`\(\frac{7\pi}4\)`, S`\(\frac{3\pi}2\)`, S`\(0\)`, "none"]], 3)}`,
        S`<b>Check.</b> \(x=\frac\pi4\): \(\sec0=1\) ✓`],
      S`\(x=\frac{3\pi}4+n\pi\); \(|y|\ge1\)`,
      plane({ view: { xmin: -1, xmax: 7, ymin: -6, ymax: 6 }, curves: [[-PI / 4 + 0.2, (3 * PI) / 4 - 0.2], [(3 * PI) / 4 + 0.2, (7 * PI) / 4 - 0.2], [(7 * PI) / 4 + 0.2, 7]].map(([a, b]) => ({ f: (x) => 1 / Math.cos(x - PI / 4), a, b, color: "violet", ...(b === 7 ? { label: "y = sec(x − π/4)" } : {}) })), vlines: [-PI / 4, (3 * PI) / 4, (7 * PI) / 4].map((x, i) => ({ x, color: "red", dash: true, label: ["x = −π/4", "x = 3π/4", "x = 7π/4"][i] })), points: [lab(PI / 4, 1, "(π/4, 1)")], step: { x: 1, y: 1 } })],
    ["An equation", S`Solve \(2\cos^2x+3\cos x+1=0\) on \([0,2\pi]\).`,
      [form(S`To solve this, we put it in the <b>quadratic form</b> \(a\cos^2x+b\cos x+c=0\), a quadratic in the single quantity \(\cos x\). Then let \(u=\cos x\), solve for \(u\), keep only \(-1\le u\le1\), and solve each equation \(\cos x=u\).`),
        S`<b>It is in the form</b> with \(a=2\), \(b=3\), \(c=1\).`,
        S`<b>Substitute.</b> Let \(u=\cos x\): \(2u^2+3u+1=0\). Factor by grouping: \(ac=2\), and two numbers with product \(2\) and sum \(3\) are \(1\) and \(2\): \(2u^2+2u+u+1=2u(u+1)+(u+1)=(2u+1)(u+1)=0\). So \(u=-\frac12\) or \(u=-1\). Both lie in \([-1,1]\), so both are kept.`,
        S`<b>Back-substitute, first value.</b> \(\cos x=-\frac12\): reference angle \(\frac\pi3\); cosine is negative in Q2 and Q3: \(x=\pi-\frac\pi3=\frac{2\pi}3\) and \(x=\pi+\frac\pi3=\frac{4\pi}3\).`,
        S`<b>Back-substitute, second value.</b> \(\cos x=-1\) only at the far left of the unit circle: \(x=\pi\).`,
        S`<b>Table.</b> ${mt([S`\(u=\cos x\)`, "reference angle", "quadrants", "solutions"], [[S`\(-\frac12\)`, S`\(\frac\pi3\)`, "Q2, Q3", S`\(\frac{2\pi}3,\ \frac{4\pi}3\)`], [S`\(-1\)`, "—", "left of the circle", S`\(\pi\)`]])}`,
        S`<b>Check.</b> \(x=\frac{2\pi}3\): \(2\cdot\frac14-\frac32+1=0\) ✓`],
      S`\(x=\frac{2\pi}3,\ \pi,\ \frac{4\pi}3\)`,
      plane(TG([[(x) => 2 * Math.cos(x) ** 2 + 3 * Math.cos(x) + 1, "violet", "y = 2cos²x + 3cos x + 1"]], V, [lab(PI, 0, "π")]))],
    ["An equation from features", S`A wave has max 10 at \(x=1\) and the next min \(-2\) at \(x=4\). Write a cosine equation.`,
      [form(S`To write it, we find each parameter of the <b>sinusoidal form</b> \(y=a\cos\big(k(x-d)\big)+c\) from the data: \(c=\frac{\max+\min}2\), \(a=\frac{\max-\min}2\), half a period from a maximum to the next minimum, and \(d\) at a maximum.`),
        S`<b>Axis.</b> \(c=\frac{10+(-2)}2=4\).`,
        S`<b>Amplitude.</b> \(a=\frac{10-(-2)}2=6\).`,
        S`<b>Period.</b> Half a period is \(4-1=3\), so the period is 6 and \(k=\frac{2\pi}6=\frac\pi3\).`,
        S`<b>Shift.</b> Cosine starts at a max, so \(d=1\).`,
        S`<b>Table of key points.</b> ${mt([S`\(x\)`, S`\(1\)`, S`\(2.5\)`, S`\(4\)`, S`\(5.5\)`, S`\(7\)`], [[S`\(y\)`, S`\(10\)`, S`\(4\)`, S`\(-2\)`, S`\(4\)`, S`\(10\)`]])}`,
        S`<b>Check.</b> \(x=4\): \(6\cos\pi+4=-2\) ✓`],
      S`\(y=6\cos\left(\frac\pi3(x-1)\right)+4\)`,
      plane(TG([[(x) => 6 * Math.cos((PI / 3) * (x - 1)) + 4, "violet", "y = 6 cos(π(x − 1)/3) + 4"]], { xmin: -1, xmax: 13, ymin: -3, ymax: 11 }, [lab(1, 10, "(1, 10)"), lab(4, -2, "(4, −2)", "red")]))],
    ["A model", S`A wheel has \(h(t)=-10\cos\left(\dfrac\pi{20}t\right)+12\). Find when \(h=17\) first, and the average rate on \([0,10]\).`,
      [form(S`To solve this, we put it in the <b>form</b> \(\cos\theta=c\) with \(\theta=\frac\pi{20}t\) (the ratio alone), find the first \(\theta\), then convert to \(t\). For the rate we use the <b>secant-slope form</b> \(\dfrac{h(t_2)-h(t_1)}{t_2-t_1}\).`),
        S`<b>Put it in the form.</b> \(-10\cos\frac\pi{20}t+12=17\). Subtract \(12\): \(-10\cos\frac\pi{20}t=5\). Divide by \(-10\): \(\cos\frac\pi{20}t=-\frac12\).`,
        S`<b>First angle.</b> The first angle with this cosine is \(\frac{2\pi}3\): \(\frac\pi{20}t=\frac{2\pi}3\).`,
        S`<b>Solve.</b> \(t=\frac{2\pi}3\cdot\frac{20}\pi=\frac{40}3\approx13.3\) s.`,
        S`<b>Rate.</b> \(h(0)=2\) and \(h(10)=-10\cos\frac\pi2+12=12\): \(\frac{12-2}{10}=1\) m/s.`,
        S`<b>Table.</b> ${mt([S`\(t\) (s)`, S`\(0\)`, S`\(10\)`, S`\(13.3\)`, S`\(20\)`], [[S`\(h(t)\) (m)`, S`\(2\)`, S`\(12\)`, S`\(17\)`, S`\(22\)`]])}`,
        S`<b>Check.</b> \(-10\left(-\frac12\right)+12=17\) ✓`],
      S`\(t\approx13.3\) s; \(1\) m/s`,
      plane(TG([[(t) => -10 * Math.cos((PI / 20) * t) + 12, "violet", "h(t) = −10 cos(πt/20) + 12"], [() => 17, "green", "h = 17"]], { xmin: 0, xmax: 40, ymin: 0, ymax: 24 }, [lab(0, 2, "(0, 2)"), lab(10, 12, "(10, 12)"), lab(40 / 3, 17, "(13.3, 17)", "amber")], { step: { x: 5, y: 2 }, xlabel: "t (s)", ylabel: "h (m)" }))],
  ]),

  practice([
    q("sinusoid", S`Find the period of \(y=3\sin\left(\dfrac{x}{2}\right)\) (2 decimals).`, num(12.57, 0.01),
      "2π/k.", [S`\(4\pi\).`], S`\(12.57\)`),
    q("reciprocal", S`How many asymptotes does \(y=\csc x\) have on \((0,2\pi)\)?`, num(1),
      "Only π is inside.", [S`\(x=\pi\).`], S`\(1\)`),
    q("equation", S`Solve \(\sqrt2\sin x+1=0\) on \([0,2\pi]\). Enter decimals (2 places).`, rootsT(0.01, 3.93, 5.5),
      "sin x = −√2/2.", [S`\(\frac{5\pi}4,\ \frac{7\pi}4\).`], S`\(x=3.93,\ 5.50\)`),
    q("value", S`Find the minimum of \(y=2\cos x-5\).`, num(-7),
      "c − |a|.", [S`\(-5-2\).`], S`\(-7\)`),
    q("model", S`A spring has \(y=4\sin(2t)\). Find the greatest rate of change.`, num(8),
      "|a|k.", [S`\(4\times2\).`], S`\(8\)`),
  ]),

  ...hard([
    ["An identity first", S`Solve \(\cos2x=3\sin x+2\) on \([0,2\pi]\).`,
      [form(S`To solve this, we put it in the <b>quadratic form</b> \(a\sin^2x+b\sin x+c=0\) (one ratio only), using the identity \(\cos2x=1-2\sin^2x\). Then let \(u=\sin x\) and solve.`),
        S`<b>Put it in the form.</b> Replace \(\cos2x\): \(1-2\sin^2x=3\sin x+2\). Move every term to one side: \(0=2\sin^2x+3\sin x+1\), so \(a=2\), \(b=3\), \(c=1\).`,
        S`<b>Substitute.</b> Let \(u=\sin x\): \(2u^2+3u+1=0\), so \((2u+1)(u+1)=0\) and \(u=-\frac12\) or \(u=-1\). Both lie in \([-1,1]\).`,
        S`<b>Back-substitute.</b> \(\sin x=-\frac12\): reference \(\frac\pi6\), Q3 and Q4, so \(x=\frac{7\pi}6,\ \frac{11\pi}6\). \(\sin x=-1\): \(x=\frac{3\pi}2\).`,
        S`<b>Check.</b> \(x=\frac{3\pi}2\): \(\cos3\pi=-1\) and \(3(-1)+2=-1\) ✓. \(x=\frac{7\pi}6\): \(\cos\frac{7\pi}3=\frac12\) and \(3\left(-\frac12\right)+2=\frac12\) ✓`],
      S`\(x=\frac{7\pi}6,\ \frac{3\pi}2,\ \frac{11\pi}6\)`,
      plane(TG([[(x) => Math.cos(2 * x), "violet", "y = cos 2x"], [(x) => 3 * Math.sin(x) + 2, "green", "y = 3 sin x + 2"]], { xmin: -0.5, xmax: 7, ymin: -2, ymax: 5 }))],
    ["Time and rate", S`A tide has high 9 m at \(t=3\) h, low 1 m at \(t=9\) h. Write \(d(t)\), find when it first falls to 7 m, and estimate the rate then.`,
      [form(S`To write the model, we fill in the <b>sinusoidal form</b> \(d(t)=a\cos\big(k(t-s)\big)+c\) from the data. To find when \(d=7\), we put it in the <b>form</b> \(\cos\theta=c\). For the rate, we use the <b>secant-slope form</b> over a short interval.`),
        S`<b>Define the parameters.</b> Axis \(c=\frac{9+1}2=5\); amplitude \(a=\frac{9-1}2=4\); high to low is half a period, \(9-3=6\) h, so the period is \(12\) h and \(k=\frac{2\pi}{12}=\frac\pi6\); cosine starts at a high, so \(s=3\). Whole form: \(d(t)=4\cos\left(\frac\pi6(t-3)\right)+5\).`,
        S`<b>Put \(d=7\) in the form \(\cos\theta=c\).</b> \(4\cos\left(\frac\pi6(t-3)\right)+5=7\), so \(\cos\left(\frac\pi6(t-3)\right)=\frac12\). The first angle after the high is \(\theta=\frac\pi3\): \(\frac\pi6(t-3)=\frac\pi3\), so \(t-3=2\) and \(t=5\) h.`,
        S`<b>Rate at \(t=5\).</b> With \(h=0.001\): \(\dfrac{d(5.001)-d(5)}{0.001}\approx-1.81\) m/h. (This matches \(-4\cdot\frac\pi6\sin\frac\pi3\approx-1.81\).) The water is falling.`],
      S`\(t=5\); about \(-1.81\) m/h`,
      plane(TG([[(t) => 4 * Math.cos((PI / 6) * (t - 3)) + 5, "violet", "d(t) = 4 cos(π(t − 3)/6) + 5"]], { xmin: 0, xmax: 24, ymin: 0, ymax: 10 }, [lab(5, 7, "(5, 7)")], { step: { x: 3, y: 1 }, xlabel: "t (h)" }))],
  ], [
    q("hard", S`How many solutions does \(\tan2x=1\) have on \([0,2\pi)\)?`, num(4),
      "Period π/2.", [S`Two full periods of \(\tan\) per \(\pi\), so 4.`], S`\(4\)`),
    q("hard", S`\(y=a\sin(kx)+c\) has max 7, min \(-1\) and period \(\dfrac\pi2\). Find \(a+k+c\).`, num(11),
      "a = 4, k = 4, c = 3.", [S`\(4+4+3\).`], S`\(11\)`),
    q("hard", S`Solve \(\sin x\cos x=\dfrac14\) on \(\left[0,\dfrac\pi2\right]\). Enter decimals (2 places).`, rootsT(0.01, 0.26, 1.31),
      "½ sin 2x = ¼.", [S`\(\sin2x=\frac12\): \(2x=\frac\pi6,\frac{5\pi}6\).`], S`\(x=0.26,\ 1.31\)`),
  ]),

  section("✅ Ready for the test?", S`<ul>
    <li>I can sketch all six trigonometric functions in radians, with asymptotes and key points.</li>
    <li>I can state amplitude, period, phase shift and axis, and write an equation from a graph.</li>
    <li>I can solve linear and quadratic equations, and equations with multiple angles or identities.</li>
    <li>I can build a model from a story and interpret it.</li>
    <li>I can find average rates and estimate instantaneous rates on a wave.</li>
  </ul>`),

  wrapUp({
    qas: [
      ["What should I check first on a graph?", "The period and the axis; then the amplitude and the shift."],
      ["What is the most common error?", "Forgetting to factor k, or using 2π/k incorrectly."],
      ["How can I avoid missing solutions?", "Sketch a graph, or count intersections before you start."],
      ["How do I check an equation from a graph?", "Substitute a max, a min and an axis point."],
      ["What comes next?", "Exponential and logarithmic functions, in chapter 6."],
    ],
    summary: [
      "sin, cos: period 2π; tan, cot: period π; reciprocals have asymptotes at the zeros.",
      "y = a sin(k(x − d)) + c.",
      "Isolate, reference angle, CAST.",
      "Models: axis, amplitude, period; rates: secants and short intervals.",
    ],
    next: "Chapter 6 introduces logarithms.",
  }),
];
