// MHF4U 3.6 — Chapter 3 Review (NEW lesson): reciprocals of linear and quadratic functions, (ax + b)/(cx + d),
// rational equations and inequalities, and rational models
import { intro, section, keyIdea, widget, examples, practice, wrapUp, table, q, num, choice, hard, plane, rat } from "./lib.mjs";
import { mt } from "../mhf4u-ch6/extab.mjs";

export const TITLE = "3.6 Chapter 3 Review";
export const ID = "6d4f0003-0001-4001-8001-000000000306";

const S = String.raw;
const V = { xmin: -6, xmax: 6, ymin: -6, ymax: 6 };
export const blocks = () => [
  intro({
    icon: "🧩",
    title: "Chapter 3 Review — Rational Functions",
    overview: S`This page pulls the chapter together before the test: each lesson's key idea on one screen, multi-step examples that combine several skills, mixed practice, a readiness checklist and a hard level. Sketch each graph before you look at the figure, and use the explorer to check inequalities.`,
    goals: [
      "recall the key idea and common mistake of each lesson;",
      "sketch reciprocals of linear and quadratic functions;",
      "analyse (ax + b)/(cx + d) completely;",
      "solve rational equations and inequalities;",
      "solve problems with rational models.",
    ],
    curriculum: "C2.1–C2.3, C3.5–C3.7, C4.1, C4.2, D1.9 (whole chapter)",
    prior: [
      [S`VA of \(\frac1{x+4}\)?`, S`\(x=-4\).`],
      [S`Turning point of \(\frac1{x^2+2}\)?`, S`\(\left(0,\tfrac12\right)\).`],
      [S`HA of \(\frac{3x+1}{x-2}\)?`, S`\(y=3\).`],
    ],
    words: [
      ["Vertical asymptote", "zero of the denominator (no common factor)", ""],
      ["Horizontal asymptote", "y = 0 for 1/f; y = a/c for (ax + b)/(cx + d)", ""],
      ["Extraneous root", "fails a restriction", ""],
      ["Critical values", "zeros of numerator and denominator", ""],
    ],
  }),

  section("📌 The chapter on one page", table(["Lesson", "Key idea", "Example", "Watch out"], [
    ["3.1 1/(kx + c)", "zero → VA; f = ±1 → invariant points", "\\(\\frac1{x-3}\\): VA 3, (4, 1)", "no x-intercept"],
    ["3.2 1/quadratic", "0, 1 or 2 VAs; vertex (h, k) → (h, 1/k)", "\\(\\frac1{x^2-4}\\): max (0, −¼)", "1/k, not k"],
    ["3.3 (ax + b)/(cx + d)", "VA −d/c, HA a/c", "\\(\\frac{x+2}{x-1}\\): x = 1, y = 1", "common factor → hole"],
    ["3.4 Equations, inequalities", "clear denominators / one fraction + sign chart", "\\(\\frac{x-4}{x+2}\\ge0\\)", "exclude denominator zeros"],
    ["3.5 Models", "asymptotes in context; rates of change", "\\(8+\\frac{500}x\\)", "average cost ≠ total cost"],
  ])),

  section("📌 Explore", S`<p>Use the rational solver to check the inequality examples and hard-level problems.</p>`),

  widget("rationalSolver", { init: { a: 1, b: 2, c: 1, d: -3, k: 2, op: "≤" } }),

  section("📌 The big picture", keyIdea(S`Every rational function in this chapter is built from a denominator that can be 0. Its zeros give vertical asymptotes (and critical values that are never included); the behaviour for large \(|x|\) gives the horizontal asymptote; and the sign of numerator and denominator on each interval solves inequalities.`)),

  examples([
    ["Reciprocal of a line", S`Sketch \(g(x)=\dfrac1{3x-6}\), showing the asymptotes and invariant points.`,
      [S`<b>Asymptotes.</b> \(3x-6=0\) gives the VA \(x=2\). The HA is \(y=0\).`,
        S`<b>Invariant points.</b> \(3x-6=1\) gives \(x=\tfrac73\), with height 1. \(3x-6=-1\) gives \(x=\tfrac53\), with height \(-1\).`,
        S`<b>Signs.</b> \(g\) has the sign of the line: negative left of 2 and positive right of 2.`,
        S`<b>Table.</b> ${mt([S`\(x\)`, S`\(3x-6\)`, S`\(g(x)\)`], [[S`\(1\)`, S`\(-3\)`, S`\(-\frac13\)`], [S`\(\frac53\)`, S`\(-1\)`, S`\(-1\)`], [S`\(2\)`, S`\(0\)`, "not defined"], [S`\(\frac73\)`, S`\(1\)`, S`\(1\)`], [S`\(3\)`, S`\(3\)`, S`\(\frac13\)`]], 2)}`,
        S`<b>Check.</b> \(g(3)=\frac13\), and the line has height 3 there: reciprocals ✓`],
      S`VA \(x=2\); invariant points \(\left(\tfrac73,1\right)\), \(\left(\tfrac53,-1\right)\)`,
      plane({ view: V, curves: [{ f: (x) => 3 * x - 6, color: "blue", label: "y = 3x − 6" }, ...rat((x) => 1 / (3 * x - 6), [2], { ...V, label: "g(x) = 1/(3x − 6)" })], vlines: [{ x: 2, color: "red", dash: true, label: "x = 2" }], points: [{ x: 7 / 3, y: 1, color: "green" }, { x: 5 / 3, y: -1, color: "green" }], step: { x: 1, y: 1 } })],
    ["Reciprocal of a quadratic", S`Find the asymptotes and turning point of \(g(x)=\dfrac1{x^2-x-2}\).`,
      [S`<b>Factor.</b> \(x^2-x-2=(x-2)(x+1)\). So the VAs are \(x=-1\) and \(x=2\). The HA is \(y=0\).`,
        S`<b>Vertex of the denominator.</b> The axis is midway: \(x=\frac12\). Then \(f\left(\frac12\right)=\frac14-\frac12-2=-\frac94\).`,
        S`<b>Turning point.</b> The reciprocal of \(-\frac94\) is \(-\frac49\): a local maximum at \(\left(\frac12,-\frac49\right)\).`,
        S`<b>Table.</b> ${mt([S`\(x\)`, S`\(x^2-x-2\)`, S`\(g(x)\)`], [[S`\(-2\)`, S`\(4\)`, S`\(0.25\)`], [S`\(0\)`, S`\(-2\)`, S`\(-0.5\)`], [S`\(0.5\)`, S`\(-2.25\)`, S`\(-0.444\)`], [S`\(1\)`, S`\(-2\)`, S`\(-0.5\)`], [S`\(3\)`, S`\(4\)`, S`\(0.25\)`]], 2)}`,
        S`<b>Check.</b> \(g(0)=-\frac12\), which is below \(-\frac49\) ✓`],
      S`VAs \(x=-1, 2\); local max \(\left(0.5,-0.\overline{4}\right)\)`,
      plane({ view: { xmin: -4, xmax: 5, ymin: -3, ymax: 3 }, curves: rat((x) => 1 / (x * x - x - 2), [-1, 2], { xmin: -4, xmax: 5, label: "g(x) = 1/(x² − x − 2)" }), vlines: [{ x: -1, color: "red", dash: true, label: "x = −1" }, { x: 2, color: "red", dash: true, label: "x = 2" }], points: [{ x: 0.5, y: -4 / 9, label: "(0.5, −0.44)", color: "amber" }], step: { x: 1, y: 1 } })],
    ["A full analysis", S`Analyse \(f(x)=\dfrac{2x-3}{x+1}\).`,
      [S`<b>Asymptotes.</b> VA \(x=-1\). HA is the ratio of the leading coefficients: \(y=2\).`,
        S`<b>Intercepts.</b> \(2x-3=0\) gives \(x=1.5\). \(f(0)=-3\).`,
        S`<b>Domain and range.</b> \(x\ne-1\) and \(y\ne2\).`,
        S`<b>Behaviour.</b> Rewrite \(f(x)=2-\frac5{x+1}\). The second term increases on each branch, so \(f\) increases on each branch.`,
        S`<b>Table.</b> ${mt([S`\(x\)`, S`\(-6\)`, S`\(-2\)`, S`\(0\)`, S`\(1.5\)`, S`\(4\)`, S`\(100\)`], [[S`\(f(x)\)`, S`\(3\)`, S`\(7\)`, S`\(-3\)`, S`\(0\)`, S`\(1\)`, S`\(1.95\)`]])}`,
        S`<b>Check.</b> \(f(4)=\frac55=1\), and \(2-\frac55=1\) ✓`],
      S`VA \(x=-1\), HA \(y=2\), \((1.5,0)\), \((0,-3)\)`,
      plane({ view: { xmin: -8, xmax: 8, ymin: -8, ymax: 10 }, curves: rat((x) => (2 * x - 3) / (x + 1), [-1], { xmin: -8, xmax: 8, label: "f(x) = (2x − 3)/(x + 1)" }), vlines: [{ x: -1, color: "red", dash: true, label: "x = −1" }], lines: [{ m: 0, b: 2, color: "red", dash: true, label: "y = 2" }], points: [{ x: 1.5, y: 0, color: "blue" }, { x: 0, y: -3, color: "green" }], step: { x: 1, y: 2 } })],
    ["An inequality", S`Solve \(\dfrac{x+2}{x-3}\le2\).`,
      [S`<b>One side zero.</b> \(\dfrac{x+2}{x-3}-2\le0\), so \(\dfrac{x+2-2(x-3)}{x-3}\le0\).`,
        S`<b>Simplify.</b> \(\dfrac{8-x}{x-3}\le0\). Multiply by \(-1\) and flip: \(\dfrac{x-8}{x-3}\ge0\).`,
        S`<b>Chart.</b> Critical values 3 (excluded) and 8 (included). Signs: \(+,-,+\).`,
        S`<b>Read.</b> \(x\lt3\) or \(x\ge8\).`,
        S`<b>Table: test each interval in the original.</b> ${mt(["interval", "test", S`\(\frac{x+2}{x-3}\)`, S`\(\le2\)?`], [[S`\(x\lt3\)`, S`\(0\)`, S`\(-0.67\)`, "yes"], [S`\(3\lt x\lt8\)`, S`\(5\)`, S`\(3.5\)`, "no"], [S`\(x=8\)`, S`\(8\)`, S`\(2\)`, "yes"], [S`\(x>8\)`, S`\(13\)`, S`\(1.5\)`, "yes"]], 3)}`,
        S`<b>Check.</b> \(x=5\): \(\frac72\le2\) is false ✓. \(x=8\): \(2\le2\) ✓. \(x=0\): \(-\frac23\le2\) ✓`],
      S`\(x\lt3\) or \(x\ge8\)`,
      plane({ view: { xmin: -4, xmax: 12, ymin: -8, ymax: 10 }, curves: [...rat((x) => (x + 2) / (x - 3), [3], { xmin: -4, xmax: 12, label: "y = (x + 2)/(x − 3)" }), { f: () => 2, color: "green", label: "y = 2" }], vlines: [{ x: 3, color: "red", dash: true, label: "x = 3" }], points: [{ x: 8, y: 2, label: "(8, 2)", color: "blue" }], step: { x: 1, y: 2 } })],
    ["Average cost below a target", S`\(A(x)=\dfrac{1200+15x}{x}\). For how many items is the average cost below 20 dollars?`,
      [S`<b>Set up.</b> \(\frac{1200+15x}x\lt20\).`,
        S`<b>Clear the denominator.</b> Here \(x>0\) as a number of items, so multiplying keeps the sign: \(1200+15x\lt20x\).`,
        S`<b>Solve.</b> \(1200\lt5x\), so \(x>240\).`,
        S`<b>Table.</b> ${mt([S`\(x\)`, S`\(100\)`, S`\(200\)`, S`\(240\)`, S`\(300\)`, S`\(600\)`], [[S`\(A(x)\)`, S`\(27\)`, S`\(21\)`, S`\(20\)`, S`\(19\)`, S`\(17\)`]])}`,
        S`<b>Check.</b> \(A(240)=5+15=20\), and \(A(300)=4+15=19\lt20\) ✓`],
      "more than 240 items",
      plane({ view: { xmin: 0, xmax: 500, ymin: 10, ymax: 40 }, curves: [{ f: (x) => 15 + 1200 / x, a: 50, b: 500, color: "violet", label: "A(x) = 15 + 1200/x" }], lines: [{ m: 0, b: 20, color: "amber", dash: true, label: "y = 20" }, { m: 0, b: 15, color: "red", dash: true, label: "y = 15" }], points: [{ x: 240, y: 20, label: "(240, 20)", color: "amber" }], step: { x: 50, y: 5 }, xlabel: "x", ylabel: "A" })],
  ]),

  practice([
    q("asymptote", S`Find the vertical asymptote of \(y=\dfrac1{5-x}\). Give the x-value.`, num(5),
      "5 − x = 0.", [S`\(x=5\).`], S`\(5\)`),
    q("maximum", S`What is the maximum value of \(y=\dfrac1{x^2+4}\)?`, num(0.25, 0.0001),
      "Smallest denominator 4.", [S`\(\frac14\).`], S`\(0.25\)`),
    q("horizontal asymptote", S`Find the horizontal asymptote of \(y=\dfrac{5x+1}{x-2}\).`, num(5),
      "a/c.", [S`\(\frac51\).`], S`\(5\)`),
    q("equation", S`Solve \(\dfrac6{x-1}=3\).`, num(3),
      "6 = 3(x − 1).", [S`\(x-1=2\).`], S`\(3\)`),
    q("inequality", S`Solve \(\dfrac{x+1}{x-2}>0\).`, choice([S`\(x\lt-1\) or \(x>2\)`, S`\(-1\lt x\lt2\)`, S`\(x>2\)`, S`\(x>-1\)`], 0),
      "Critical values −1 and 2.", ["Signs +, −, +."], S`\(x\lt-1\) or \(x>2\)`),
  ]),

  section("📌 Am I ready for the test?", S`<ul style="list-style:none;padding-left:0;">
    ${[
      ["3.1", "I can sketch y = 1/(kx + c) with asymptotes and invariant points."],
      ["3.2", "I can sketch the reciprocal of a quadratic with 0, 1 or 2 asymptotes."],
      ["3.3", "I can find the asymptotes, intercepts and holes of (ax + b)/(cx + d)."],
      ["3.4", "I can solve rational equations (rejecting extraneous roots) and inequalities with sign charts."],
      ["3.5", "I can build and interpret rational models and their rates of change."],
    ].map(([c, t]) => `<li style="margin:6px 0;"><label><input type="checkbox"> <strong>${c}</strong> — ${t}</label></li>`).join("")}
  </ul>`),

  ...hard([
    ["Find the function, then solve", S`\(f(x)=\dfrac{ax+1}{x+b}\) has VA \(x=-2\) and passes through \(\left(2,\tfrac34\right)\). Find \(f\), then solve \(f(x)\lt\tfrac12\).`,
      [S`\(b=2\); \(\frac{2a+1}{4}=\frac34\Rightarrow a=1\): \(f(x)=\frac{x+1}{x+2}\).`, S`\(\frac{x+1}{x+2}-\frac12\lt0\Rightarrow\frac{2x+2-x-2}{2(x+2)}\lt0\Rightarrow\frac{x}{x+2}\lt0\).`, S`Critical values \(-2\), \(0\): signs +, −, +.`],
      S`\(f(x)=\dfrac{x+1}{x+2}\); \(-2\lt x\lt0\)`,
      plane({ view: V, curves: [...rat((x) => (x + 1) / (x + 2), [-2], { ...V, label: "f(x) = (x + 1)/(x + 2)" }), { f: () => 0.5, color: "green", label: "y = ½" }], vlines: [{ x: -2, color: "red", dash: true, label: "x = −2" }], lines: [{ m: 0, b: 1, color: "red", dash: true, label: "y = 1" }], points: [{ x: 2, y: 0.75, label: "(2, ¾)", color: "blue" }, { x: 0, y: 0.5, label: "(0, ½)", color: "amber" }], step: { x: 1, y: 1 } })],
    ["A family of reciprocals", S`For \(g(x)=\dfrac1{x^2-4x+k}\): for which \(k\) is there exactly one vertical asymptote? State the range when \(k=5\).`,
      [S`One VA when \(x^2-4x+k\) has a double zero: discriminant \(16-4k=0\Rightarrow k=4\).`, S`\(k=5\): \((x-2)^2+1\ge1\Rightarrow0\lt g\le1\).`],
      S`\(k=4\); range \(0\lt y\le1\)`],
  ], [
    q("hard", S`How many vertical asymptotes does \(y=\dfrac1{x^2+2x-8}\) have?`, num(2),
      "Factor.", [S`\((x+4)(x-2)\).`], S`\(2\)`),
    q("hard", S`Solve \(\dfrac{x^2}{x-1}=\dfrac1{x-1}\).`, num(-1),
      "Watch the restriction.", [S`\(x^2=1\Rightarrow x=\pm1\), but \(x\ne1\).`], S`\(-1\)`),
    q("hard", S`How many integers satisfy \(\dfrac{x-3}{x+1}\le0\)?`, num(4),
      "−1 < x ≤ 3.", [S`\(0,1,2,3\).`], S`\(4\)`),
  ]),

  wrapUp({
    qas: [
      ["How should I study for this test?", "Do the mixed practice and the hard level without notes, then revisit the explorer for each mistake."],
      ["What are the most common mistakes?", "Including a denominator zero in an inequality, forgetting restrictions, using b/d instead of a/c for the horizontal asymptote, and multiplying an inequality by a variable expression."],
      ["How much work should I show?", "State restrictions, show the single-fraction form and a sign chart, and label asymptotes and intercepts on sketches."],
      ["What is the fastest way to sketch a rational function?", "Asymptotes first (dashed), then intercepts, then one test point in each region."],
      ["How does this lead to Chapter 4?", "Chapter 4 switches to trigonometry in radians; rational expressions return in identities like tan x = sin x / cos x."],
    ],
    summary: [
      "Zeros of the denominator → asymptotes / excluded values.",
      "HA: 0 for 1/f, a/c for (ax + b)/(cx + d).",
      "Equations: clear denominators; inequalities: sign chart.",
      "Models: read asymptotes and rates in context.",
    ],
    next: "Write the Chapter 3 test. Chapter 4 begins trigonometry in radians.",
  }),
];
