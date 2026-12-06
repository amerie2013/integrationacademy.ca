// MHF4U 5.4 — Solving Trigonometric Equations: linear and quadratic equations on [0, 2π], multiple angles, and
// equations that need an identity first
import { intro, section, keyIdea, widget, examples, practice, wrapUp, watchOut, table, q, rootsT, hard, plane, num, form } from "./lib.mjs";
import { mt } from "../mhf4u-ch6/extab.mjs";
import { TG, UC, PI } from "./trigfig.mjs";

export const TITLE = "5.4 Solving Trigonometric Equations";
export const ID = "75d7daa2-6531-4114-8241-56336068c80c";

const S = String.raw;
const lab = (x, y, label, color = "blue") => ({ x, y, label, color });
const V = { xmin: -0.5, xmax: 7, ymin: -2, ymax: 2 };
export const blocks = () => [
  intro({
    icon: "🎯",
    title: "Solving Trigonometric Equations",
    overview: S`Because trigonometric functions repeat, an equation such as \(\sin x=\frac12\) has infinitely many solutions, so we state an interval, usually \([0,2\pi]\). The method has three stages: isolate the ratio, find the reference angle, then use CAST to place every solution. Quadratic equations factor just as they do in algebra, and identities can turn a harder equation into one of these.`,
    goals: [
      "solve linear equations on \\([0,2\\pi]\\), exactly and approximately;",
      "solve quadratic equations in a ratio by factoring;",
      "solve equations with multiple angles such as \\(\\sin2x\\);",
      "use identities before solving;",
      "confirm solutions with a graph.",
    ],
    curriculum: "B3.4 (solve linear and quadratic trigonometric equations, with and without graphing technology)",
    prior: [
      [S`Solve \(2u-1=0\).`, S`\(u=\frac12\).`],
      [S`Factor \(2u^2-u-1\).`, S`\((2u+1)(u-1)\).`],
      [S`Quadrants where \(\cos x\lt0\)?`, S`Q2 and Q3.`],
    ],
    words: [
      ["Reference angle", "the acute angle for |ratio|", ""],
      ["Principal value", "the calculator's inverse result", "\\(\\sin^{-1}0.3\\)"],
      ["Multiple angle", "kx with k > 1", "\\(\\sin2x\\)"],
      ["Interval", "the set of x considered", "\\([0,2\\pi]\\)"],
    ],
  }),

  section("📌 Placing the solutions", S`
  ${table(["Quadrant", "Angle from reference α", "Example, α = π/6"], [
    ["Q1", "α", "π/6"],
    ["Q2", "π − α", "5π/6"],
    ["Q3", "π + α", "7π/6"],
    ["Q4", "2π − α", "11π/6"],
  ])}
  ${plane(TG([[Math.sin, "violet", "y = sin x"], [() => 0.5, "green", "y = ½"]], V, [lab(PI / 6, 0.5, "π/6"), lab((5 * PI) / 6, 0.5, "5π/6")]), "sin x = 1/2 meets the line twice in one cycle.")}
  ${keyIdea(S`A linear equation has at most two solutions in \([0,2\pi]\). If \(|\sin x|\) or \(|\cos x|\) would have to exceed 1, there are none. For \(\sin kx=c\), solve for \(kx\) on \([0,2k\pi]\), and then divide by \(k\).`)}`),

  section("📌 Explore", S`<p>Choose sin, cos or tan and drag the value of \(k\). Each intersection with the horizontal line is one solution. Watch solutions disappear when \(k\) goes beyond \(\pm1\) for sine and cosine.</p>`),

  widget("ibTrigEq", { init: [0, -0.6] }),

  section("📌 Quadratic equations", S`
  <p>Treat the ratio as a variable: \(2\cos^2x-\cos x-1=0\) is \((2\cos x+1)(\cos x-1)=0\). Solve each factor separately, then collect the solutions in order.</p>
  ${plane(UC(120, "2π/3", [{ x: Math.cos((4 * PI) / 3), y: Math.sin((4 * PI) / 3), label: "4π/3", color: "red" }, { x: 1, y: 0, label: "0", color: "blue" }]), "cos x = −1/2 and cos x = 1 give the solutions on the circle.")}
  ${watchOut([
    "Do not divide both sides by sin x or cos x: you can lose solutions. Factor instead.",
    "For calculator work, use radian mode, and adjust a negative principal value.",
    "With sin 2x = c, list x-values from 0 to 2π; there are usually four.",
    "Check each answer: especially after using identities or squaring.",
    "State both exact values and decimals as asked.",
  ])}`),

  examples([
    ["A special value", S`Solve \(2\cos x+\sqrt3=0\) on \([0,2\pi]\).`,
      [form(S`To solve this, we put it in the <b>form</b> \(\cos x=c\) (the ratio alone). Then the reference angle comes from \(|c|\), and the quadrants come from the sign of \(c\).`),
        S`<b>Put it in the form.</b> Subtract \(\sqrt3\): \(2\cos x=-\sqrt3\). Divide by \(2\): \(\cos x=-\frac{\sqrt3}2\).`,
        S`<b>Reference angle.</b> \(\cos\frac\pi6=\frac{\sqrt3}2\), so it is \(\frac\pi6\).`,
        S`<b>Quadrants.</b> Cosine is negative in Q2 and Q3: \(\pi-\frac\pi6=\frac{5\pi}6\) and \(\pi+\frac\pi6=\frac{7\pi}6\).`,
        S`<b>Table.</b> ${mt([S`\(x\)`, S`\(\cos x\)`, S`\(2\cos x+\sqrt3\)`], [[S`\(\frac\pi6\)`, S`\(0.866\)`, S`\(3.46\)`], [S`\(\frac{5\pi}6\)`, S`\(-0.866\)`, S`\(0\)`], [S`\(\frac{7\pi}6\)`, S`\(-0.866\)`, S`\(0\)`]], 2)}`,
        S`<b>Check.</b> \(2\left(-\frac{\sqrt3}2\right)+\sqrt3=0\) at both angles ✓`],
      S`\(x=\frac{5\pi}6,\ \frac{7\pi}6\)`,
      plane(TG([[Math.cos, "violet", "y = cos x"], [() => -Math.sqrt(3) / 2, "green", "y = −√3/2"]], V, [lab((5 * PI) / 6, -Math.sqrt(3) / 2, "5π/6"), lab((7 * PI) / 6, -Math.sqrt(3) / 2, "7π/6")]))],
    ["A non-special value", S`Solve \(3\sin x-1=0\) on \([0,2\pi]\), to 2 decimals.`,
      [form(S`To solve this, we put it in the <b>form</b> \(\sin x=c\) (the ratio alone). The reference angle is \(\sin^{-1}|c|\) (calculator in radians), and the quadrants come from the sign of \(c\).`),
        S`<b>Put it in the form.</b> Add \(1\): \(3\sin x=1\). Divide by \(3\): \(\sin x=\frac13\).`,
        S`<b>Reference angle.</b> With the calculator in radians, \(\sin^{-1}\frac13\approx0.34\).`,
        S`<b>Quadrants.</b> Sine is positive in Q1 and Q2: \(x\approx0.34\) and \(x\approx\pi-0.34\approx2.80\).`,
        S`<b>Table.</b> ${mt([S`\(x\)`, S`\(\sin x\)`, S`\(3\sin x-1\)`], [[S`\(0.34\)`, S`\(0.333\)`, S`\(\approx0\)`], [S`\(\frac\pi2\)`, S`\(1\)`, S`\(2\)`], [S`\(2.80\)`, S`\(0.335\)`, S`\(\approx0\)`]], 2)}`,
        S`<b>Check.</b> \(3\sin2.80-1\approx3(0.335)-1\approx0\) ✓`],
      S`\(x\approx0.34,\ 2.80\)`,
      plane(TG([[Math.sin, "violet", "y = sin x"], [() => 1 / 3, "green", "y = ⅓"]], V, [lab(0.34, 1 / 3, "0.34"), lab(2.8, 1 / 3, "2.80")]))],
    ["Quadratic by factoring", S`Solve \(2\sin^2x-\sin x-1=0\) on \([0,2\pi]\).`,
      [form(S`To solve this, we put it in the <b>quadratic form</b> \(a\sin^2x+b\sin x+c=0\), a quadratic in the single quantity \(\sin x\). Then let \(u=\sin x\), solve for \(u\), keep only \(-1\le u\le1\), and solve each equation \(\sin x=u\).`),
        S`<b>It is in the form</b> with \(a=2\), \(b=-1\), \(c=-1\) (\(\sin^2x\) means \((\sin x)^2\)).`,
        S`<b>Substitute.</b> Let \(u=\sin x\): \(2u^2-u-1=0\). Factor by grouping: \(ac=-2\), and two numbers with product \(-2\) and sum \(-1\) are \(-2\) and \(1\): \(2u^2-2u+u-1=2u(u-1)+(u-1)=(2u+1)(u-1)=0\). So \(u=-\frac12\) or \(u=1\). Both lie between \(-1\) and \(1\), so both are kept.`,
        S`<b>Back-substitute, first value.</b> \(\sin x=-\frac12\): the reference angle is \(\frac\pi6\), and sine is negative in Q3 and Q4: \(x=\pi+\frac\pi6=\frac{7\pi}6\) and \(x=2\pi-\frac\pi6=\frac{11\pi}6\).`,
        S`<b>Back-substitute, second value.</b> \(\sin x=1\) only at the top of the unit circle: \(x=\frac\pi2\).`,
        S`<b>Table.</b> ${mt([S`\(u=\sin x\)`, "reference angle", "quadrants", "solutions"], [[S`\(-\frac12\)`, S`\(\frac\pi6\)`, "Q3, Q4", S`\(\frac{7\pi}6,\ \frac{11\pi}6\)`], [S`\(1\)`, "—", "top of the circle", S`\(\frac\pi2\)`]])}`,
        S`<b>Check.</b> \(x=\frac{7\pi}6\): \(2\cdot\frac14+\frac12-1=0\) ✓`],
      S`\(x=\frac\pi2,\ \frac{7\pi}6,\ \frac{11\pi}6\)`,
      plane(TG([[(x) => 2 * Math.sin(x) ** 2 - Math.sin(x) - 1, "violet", "y = 2sin²x − sin x − 1"]], { xmin: -0.5, xmax: 7, ymin: -2, ymax: 2 }, [lab(PI / 2, 0, "π/2"), lab((7 * PI) / 6, 0, "7π/6"), lab((11 * PI) / 6, 0, "11π/6")]))],
    ["A multiple angle", S`Solve \(\sin2x=\dfrac{\sqrt3}2\) on \([0,2\pi]\).`,
      [form(S`To solve this, we put it in the <b>form</b> \(\sin\theta=c\) with \(\theta=2x\). Solve for \(\theta\) over the whole range that \(\theta\) covers, then divide by \(2\).`),
        S`<b>Range of \(\theta\).</b> If \(0\le x\le2\pi\), then \(0\le2x\le4\pi\). So solve for \(\theta=2x\) over two turns.`,
        S`<b>One turn.</b> \(2x=\frac\pi3\) or \(\frac{2\pi}3\).`,
        S`<b>Add a turn.</b> \(2x=\frac{7\pi}3\) or \(\frac{8\pi}3\).`,
        S`<b>Divide by 2.</b> \(x=\frac\pi6,\ \frac\pi3,\ \frac{7\pi}6,\ \frac{4\pi}3\).`,
        S`<b>Table.</b> Solve for \(2x\) over two turns, then halve. ${mt([S`\(2x\)`, S`\(\frac\pi3\)`, S`\(\frac{2\pi}3\)`, S`\(\frac{7\pi}3\)`, S`\(\frac{8\pi}3\)`], [[S`\(x\)`, S`\(\frac\pi6\)`, S`\(\frac\pi3\)`, S`\(\frac{7\pi}6\)`, S`\(\frac{4\pi}3\)`]])}`,
        S`<b>Check.</b> \(y=\sin2x\) has two cycles on \([0,2\pi]\), and the line meets each twice: 4 solutions ✓`],
      S`\(x=\frac\pi6,\ \frac\pi3,\ \frac{7\pi}6,\ \frac{4\pi}3\)`,
      plane(TG([[(x) => Math.sin(2 * x), "violet", "y = sin 2x"], [() => Math.sqrt(3) / 2, "green", "y = √3/2"]], V, [lab(PI / 6, Math.sqrt(3) / 2, "π/6"), lab(PI / 3, Math.sqrt(3) / 2, "π/3")]))],
    ["Using an identity", S`Solve \(\sin2x=\cos x\) on \([0,2\pi]\).`,
      [form(S`To solve this, we put it in the <b>product form</b> \(A\cdot B=0\), so \(A=0\) or \(B=0\). The double-angle identity \(\sin2x=2\sin x\cos x\) creates a common factor \(\cos x\).`),
        S`<b>Identity.</b> \(\sin2x=2\sin x\cos x\), so \(2\sin x\cos x-\cos x=0\).`,
        S`<b>Put it in the product form.</b> Do not divide by \(\cos x\), since that loses solutions: \(\cos x(2\sin x-1)=0\).`,
        S`<b>First.</b> \(\cos x=0\): \(x=\frac\pi2,\ \frac{3\pi}2\).`,
        S`<b>Second.</b> \(\sin x=\frac12\): \(x=\frac\pi6,\ \frac{5\pi}6\).`,
        S`<b>Table.</b> ${mt(["factor", "equation", "solutions"], [[S`\(\cos x\)`, S`\(\cos x=0\)`, S`\(\frac\pi2,\ \frac{3\pi}2\)`], [S`\(2\sin x-1\)`, S`\(\sin x=\frac12\)`, S`\(\frac\pi6,\ \frac{5\pi}6\)`]])}`,
        S`<b>Check.</b> \(x=\frac\pi6\): \(\sin\frac\pi3=\frac{\sqrt3}2=\cos\frac\pi6\) ✓`],
      S`\(x=\frac\pi6,\ \frac\pi2,\ \frac{5\pi}6,\ \frac{3\pi}2\)`,
      plane(TG([[(x) => Math.sin(2 * x), "violet", "y = sin 2x"], [Math.cos, "green", "y = cos x"]], V, [lab(PI / 6, Math.sqrt(3) / 2, "π/6"), lab(PI / 2, 0, "π/2"), lab((5 * PI) / 6, -Math.sqrt(3) / 2, "5π/6"), lab((3 * PI) / 2, 0, "3π/2")]))],
  ]),

  practice([
    q("linear", S`Solve \(2\sin x-1=0\) on \([0,2\pi]\). Enter the solutions as decimals (2 places), separated by commas.`, rootsT(0.01, 0.52, 2.62),
      "sin x = 1/2.", [S`\(\frac\pi6\) and \(\frac{5\pi}6\).`], S`\(x=0.52,\ 2.62\)`),
    q("linear", S`Solve \(\tan x=1\) on \([0,2\pi]\). Enter decimals (2 places).`, rootsT(0.01, 0.79, 3.93),
      "Q1 and Q3.", [S`\(\frac\pi4\) and \(\frac{5\pi}4\).`], S`\(x=0.79,\ 3.93\)`),
    q("approximate", S`Solve \(5\cos x=2\) on \([0,2\pi]\). Enter decimals (2 places).`, rootsT(0.01, 1.16, 5.12),
      "Q1 and Q4.", [S`\(\cos^{-1}0.4\approx1.16\); \(2\pi-1.16\approx5.12\).`], S`\(x=1.16,\ 5.12\)`),
    q("quadratic", S`Solve \(\cos^2x-1=0\) on \([0,2\pi)\). Enter decimals (2 places).`, rootsT(0.01, 0, 3.14),
      "cos x = ±1.", [S`\(0\) and \(\pi\).`], S`\(x=0,\ 3.14\)`),
    q("count", S`How many solutions does \(\cos3x=0.5\) have on \([0,2\pi]\)?`, num(6),
      "Two per cycle, three cycles.", [S`\(3\times2\).`], S`\(6\)`),
  ]),

  ...hard([
    ["Double angle in cosine", S`Solve \(\cos2x+\sin x=0\) on \([0,2\pi]\).`,
      [form(S`To solve this, we put it in the <b>quadratic form</b> \(a\sin^2x+b\sin x+c=0\) (one ratio only), using the identity \(\cos2x=1-2\sin^2x\). Then let \(u=\sin x\) and solve.`),
        S`<b>Put it in the form.</b> Replace \(\cos2x\): \(1-2\sin^2x+\sin x=0\). Multiply by \(-1\) and order the terms: \(2\sin^2x-\sin x-1=0\), so \(a=2\), \(b=-1\), \(c=-1\).`,
        S`<b>Substitute.</b> Let \(u=\sin x\): \(2u^2-u-1=0\), so \((2u+1)(u-1)=0\) and \(u=-\frac12\) or \(u=1\). Both lie in \([-1,1]\).`,
        S`<b>Back-substitute.</b> \(\sin x=-\frac12\): reference \(\frac\pi6\), Q3 and Q4, so \(x=\frac{7\pi}6,\ \frac{11\pi}6\). \(\sin x=1\): \(x=\frac\pi2\).`,
        S`<b>Check.</b> \(x=\frac\pi2\): \(\cos\pi+\sin\frac\pi2=-1+1=0\) ✓. \(x=\frac{7\pi}6\): \(\cos\frac{7\pi}3+\sin\frac{7\pi}6=\frac12-\frac12=0\) ✓`],
      S`\(x=\frac\pi2,\ \frac{7\pi}6,\ \frac{11\pi}6\)`,
      plane(TG([[(x) => Math.cos(2 * x) + Math.sin(x), "violet", "y = cos 2x + sin x"]], { xmin: -0.5, xmax: 7, ymin: -2, ymax: 2 }))],
    ["A reciprocal equation", S`Solve \(2\sec^2x-\tan^2x-5=0\) on \([0,2\pi]\), exactly.`,
      [form(S`To solve this, we put it in the <b>form</b> \(\tan^2x=c\) (one ratio only), using the Pythagorean identity \(\sec^2x=1+\tan^2x\). Then \(\tan x=\pm\sqrt c\).`),
        S`<b>Put it in the form.</b> Replace \(\sec^2x\): \(2(1+\tan^2x)-\tan^2x-5=0\), so \(2+2\tan^2x-\tan^2x-5=0\) and \(\tan^2x=3\).`,
        S`<b>Take square roots.</b> \(\tan x=\sqrt3\) or \(\tan x=-\sqrt3\). Since \(\tan\frac\pi3=\sqrt3\), the reference angle is \(\frac\pi3\).`,
        S`<b>Quadrants.</b> \(\tan x>0\) in Q1 and Q3: \(\frac\pi3,\ \frac{4\pi}3\). \(\tan x<0\) in Q2 and Q4: \(\frac{2\pi}3,\ \frac{5\pi}3\). One solution in each quadrant.`,
        S`<b>Check.</b> \(x=\frac\pi3\): \(\sec^2\frac\pi3=4\), \(\tan^2\frac\pi3=3\), and \(2(4)-3-5=0\) ✓`],
      S`\(x=\frac\pi3,\ \frac{2\pi}3,\ \frac{4\pi}3,\ \frac{5\pi}3\)`],
  ], [
    q("hard", S`Solve \(2\sin^2x+\sin x=0\) on \([0,2\pi)\). Enter decimals (2 places).`, rootsT(0.01, 0, 3.14, 3.67, 5.76),
      "Factor out sin x.", [S`\(\sin x=0\): \(0,\pi\). \(\sin x=-\frac12\): \(\frac{7\pi}6,\frac{11\pi}6\).`], S`\(x=0,\ 3.14,\ 3.67,\ 5.76\)`),
    q("hard", S`Solve \(\tan^2x-3\tan x+2=0\) on \([0,\pi)\). Enter decimals (2 places).`, rootsT(0.01, 0.79, 1.11),
      "Factor.", [S`\(\tan x=1\) or \(2\): \(\frac\pi4\) and \(\tan^{-1}2\approx1.11\).`], S`\(x=0.79,\ 1.11\)`),
    q("hard", S`How many solutions does \(\cos2x=\cos x\) have on \([0,2\pi)\)?`, num(3),
      "2cos²x − cos x − 1 = 0.", [S`\(\cos x=1\): \(0\). \(\cos x=-\frac12\): \(\frac{2\pi}3,\frac{4\pi}3\).`], S`\(3\)`),
  ]),

  wrapUp({
    qas: [
      ["Why specify an interval?", "A periodic function repeats, so without an interval there are infinitely many solutions."],
      ["Why not divide by cos x?", "cos x may be 0, which is a solution. Dividing loses it. Factoring keeps it."],
      ["How do I find the general solution?", "Add a multiple of the period: x = π/6 + 2nπ, for instance."],
      ["What does my calculator give?", "One principal value. Use CAST to find the others."],
      ["When is there no solution?", "When a value outside [−1, 1] is required of sine or cosine."],
    ],
    summary: [
      "Isolate the ratio, find the reference angle, and apply CAST.",
      "Factor quadratic equations; never divide by a ratio.",
      "For sin kx, list angles over k cycles and then divide by k.",
      "Use identities to get a single ratio.",
    ],
    next: "5.5 applies these skills to models with rates of change.",
  }),
];
