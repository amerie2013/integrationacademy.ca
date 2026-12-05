// MHF4U 6.6 — Chapter 6 Review (NEW lesson): exponentials and their inverses, logarithms, transformations,
// the power law and logarithmic scales, in multi-step examples.
import { intro, section, keyIdea, widget, examples, practice, wrapUp, table, q, num, choice, hard, plane, form } from "./lib.mjs";
import { mt } from "./extab.mjs";

export const TITLE = "6.6 Chapter 6 Review";
export const ID = "6d4f0006-0001-4001-8001-000000000606";

const S = String.raw;
const L = Math.log10;
const lg = (b) => (x) => Math.log(x) / Math.log(b);
const va = (x) => ({ x, color: "red", dash: true });
export const blocks = () => [
  intro({
    icon: "🧩",
    title: "Chapter 6 Review — Exponential and Logarithmic Functions",
    overview: S`This page pulls the chapter together before the test: each lesson's key idea on one screen, multi-step examples that combine several skills, mixed practice and two harder problems. The thread through all of it is one sentence: <em>a logarithm is an exponent</em>.`,
    goals: [
      "recall the key idea and common mistake of each lesson;",
      "move between exponential and logarithmic form;",
      "graph transformed logarithmic functions;",
      "use the power law and change of base;",
      "solve problems on logarithmic scales.",
    ],
    curriculum: "A1.1–A1.4, A2.1–A2.4, A3.1 (whole chapter)",
    prior: [
      [S`Inverse of \(y=5^x\)?`, S`\(y=\log_5x\).`],
      [S`\(\log_4\frac1{16}\)?`, S`\(-2\).`],
      [S`Asymptote of \(y=\log(x-3)\)?`, S`\(x=3\).`],
    ],
    words: [
      ["Logarithm", "an exponent: \\(\\log_bx=y\\Leftrightarrow b^y=x\\)", ""],
      ["Power law", "\\(\\log_bx^n=n\\log_bx\\)", ""],
      ["Change of base", "\\(\\log_bx=\\frac{\\log x}{\\log b}\\)", ""],
      ["Log scale", "equal steps are equal ratios", ""],
    ],
  }),

  section("📌 The chapter on one page", table(["Lesson", "Key idea", "Example", "Watch out"], [
    ["6.1 Inverse", "reflect \\(y=b^x\\) in \\(y=x\\)", "\\((2,4)\\to(4,2)\\)", "inverse ≠ reciprocal"],
    ["6.2 Logarithms", "\\(\\log_bx=y\\Leftrightarrow b^y=x\\)", "\\(\\log_381=4\\)", "argument must be positive"],
    ["6.3 Transformations", "\\(a\\log_b(k(x-d))+c\\); VA \\(x=d\\)", "\\(\\log_2(x-3)+1\\)", "factor k first"],
    ["6.4 Power law", "\\(\\log_bx^n=n\\log_bx\\)", "\\(2^x=50\\Rightarrow x=\\frac{\\log50}{\\log2}\\)", "\\((\\log x)^2\\ne2\\log x\\)"],
    ["6.5 Log scales", "difference d → ratio \\(10^d\\)", "pH 2 vs 5: 1000×", "decibels: divide by 10"],
  ])),

  section("📌 Explore", S`<p>Use the explorer to check your graphs: change the base and the shifts, and compare with the examples below.</p>`),

  widget("ibLogGraph", { init: [3, -2, 1] }),

  section("📌 The big picture", keyIdea(S`Exponential and logarithmic functions are inverses. Every question in this chapter can be turned around: a logarithm question into an exponent question, a horizontal asymptote into a vertical one, a factor of 10 into a step of 1.`)),

  examples([
    ["Inverse, then evaluate", S`For \(f(x)=3^x\): (a) write \(f^{-1}\) as a logarithm; (b) evaluate \(f^{-1}(81)\) and \(f^{-1}\left(\frac19\right)\).`,
      [form(S`To find the inverse, we swap \(x\) and \(y\) and put it in the <b>form</b> \(3^{y}=x\), whose logarithmic form is \(y=\log_3x\).`),
        S`<b>Goal and plan.</b> The inverse undoes \(f\); its value at 81 is the exponent that turns 3 into 81. Write the inverse, then match powers.`,
        S`<b>(a)</b> Swap: \(x=3^y\). By the definition of a logarithm, \(y=\log_3x\). So \(f^{-1}(x)=\log_3x\).`,
        S`<b>(b) Table of \(f\) and its swap.</b> ${mt([S`\(x\)`, S`\(f(x)=3^x\)`, S`\(x\)`, S`\(f^{-1}(x)\)`], [[S`\(-2\)`, S`\(\frac19\)`, S`\(\frac19\)`, S`\(-2\)`], [S`\(0\)`, S`\(1\)`, S`\(1\)`, S`\(0\)`], [S`\(2\)`, S`\(9\)`, S`\(9\)`, S`\(2\)`], [S`\(4\)`, S`\(81\)`, S`\(81\)`, S`\(4\)`]], 2)} So \(f^{-1}(81)=4\) and \(f^{-1}\left(\frac19\right)=-2\).`,
        S`<b>Check.</b> \(f(4)=3^4=81\) and \(f(-2)=\frac19\), so \(f^{-1}\) returns the inputs ✓`],
      S`\(f^{-1}(x)=\log_3x\); \(4\) and \(-2\)`,
      plane({ view: { xmin: -5, xmax: 90, ymin: -3, ymax: 5 }, curves: [{ f: lg(3), a: 0.01, color: "violet", label: "y = log₃ x" }], points: [{ x: 9, y: 2, label: "(9, 2)", color: "blue" }, { x: 81, y: 4, label: "(81, 4)", color: "amber" }, { x: 1 / 9, y: -2, label: "(1/9, −2)", color: "amber" }], step: { x: 10, y: 1 } })],
    ["A transformed graph", S`For \(y=-2\log_3(x+2)+1\), state the asymptote, domain and range, and map the key points of \(y=\log_3x\) with a table.`,
      [form(S`To graph it, we put it in the <b>transformation form</b> \(y=a\log_3\big(k(x-d)\big)+c\), with mapping rule \((x,y)\to\left(\frac xk+d,\ ay+c\right)\).`),
        S`<b>Goal and plan.</b> Read the parameters, explain each, write the mapping rule and apply it to a table.`,
        S`<b>Put it in the form.</b> \(y=-2\log_3\big(1(x-(-2))\big)+1\), so \(a=-2\), \(k=1\), \(d=-2\), \(c=1\). \(x+2=x-(-2)\), so the shift is 2 <i>left</i>: the argument equals the parent's input when \(x\) is 2 smaller. \(a=-2\) doubles every output and changes its sign; then \(c=1\) adds 1.`,
        S`<b>Mapping rule.</b> \((x,\,y)\to(x-2,\ -2y+1)\).`,
        S`<b>Tables.</b> ${mt([S`\(x\)`, S`\(y=\log_3x\)`, S`\(x-2\)`, S`\(-2y+1\)`], [[S`\(\frac13\)`, S`\(-1\)`, S`\(-\frac53\)`, S`\(3\)`], [S`\(1\)`, S`\(0\)`, S`\(-1\)`, S`\(1\)`], [S`\(3\)`, S`\(1\)`, S`\(1\)`, S`\(-1\)`], [S`\(9\)`, S`\(2\)`, S`\(7\)`, S`\(-3\)`]], 2)}`,
        S`<b>Asymptote, domain, range.</b> The asymptote \(x=0\) moves 2 left: \(x=-2\). The argument must be positive: \(x+2>0\), so \(x>-2\). The range is still all real numbers. Because \(a\lt0\), the graph decreases.`,
        S`<b>Check.</b> \(x=7\): \(-2\log_39+1=-2(2)+1=-3\) ✓`],
      S`VA \(x=-2\); domain \(x>-2\); range \(\mathbb R\); \(\left(-\frac53,3\right),(-1,1),(1,-1),(7,-3)\)`,
      plane({ view: { xmin: -4, xmax: 10, ymin: -5, ymax: 4 }, vlines: [{ x: -2, color: "red", dash: true, label: "x = −2" }], curves: [{ f: lg(3), a: 0.01, color: "gray", label: "y = log₃ x" }, { f: (x) => -2 * lg(3)(x + 2) + 1, a: -1.995, color: "violet", label: "y = −2log₃(x + 2) + 1" }], points: [{ x: -1, y: 1, label: "(−1, 1)", color: "violet" }, { x: 1, y: -1, label: "(1, −1)", color: "violet" }, { x: 7, y: -3, label: "(7, −3)", color: "violet" }, { x: 9, y: 2, label: "(9, 2)", color: "gray" }], step: { x: 1, y: 1 } })],
    ["Exact and approximate values", S`Evaluate \(\log_{16}8\) exactly and \(\log_{16}100\) to three decimals.`,
      [form(S`For the exact value, we put it in <b>exponential form</b>, then the <b>common-base form</b> \(2^{M}=2^{N}\). For the approximate value, we use the <b>change-of-base form</b> \(\log_bx=\dfrac{\log x}{\log b}\).`),
        S`<b>Goal and plan.</b> 16 and 8 are both powers of 2, so the first value is exact. 100 is not a power of 16, so the second needs change of base.`,
        S`<b>Exact, with a common base.</b> Let \(y=\log_{16}8\): \(16^y=8\Rightarrow(2^4)^y=2^3\Rightarrow2^{4y}=2^3\Rightarrow4y=3\Rightarrow y=\frac34\).`,
        S`<b>Approximate, with change of base.</b> \(\log_{16}100=\dfrac{\log100}{\log16}=\dfrac2{1.2041}\approx1.661\).`,
        S`<b>Table of powers of 16.</b> ${mt([S`\(y\)`, S`\(16^y\)`], [[S`\(\frac34\)`, S`\(8\)`], [S`\(1\)`, S`\(16\)`], [S`\(1.661\)`, S`\(\approx100\)`], [S`\(2\)`, S`\(256\)`]])}`,
        S`<b>Check.</b> \(16^{3/4}=\left(\sqrt[4]{16}\right)^3=2^3=8\) ✓, and 1.661 is between 1 and 2 because \(16<100<256\) ✓`],
      S`\(\frac34\) and \(\approx1.661\)`,
      plane({ view: { xmin: -5, xmax: 110, ymin: -1, ymax: 3 }, curves: [{ f: lg(16), a: 0.05, color: "violet", label: "y = log₁₆ x" }], points: [{ x: 8, y: 0.75, label: "(8, 3/4)", color: "amber" }, { x: 16, y: 1, label: "(16, 1)", color: "blue" }, { x: 100, y: 1.661, label: "(100, 1.661)", color: "amber" }], step: { x: 10, y: 0.5 } })],
    ["Solve with the power law", S`A population of bacteria is \(N=400(1.15)^t\) after \(t\) hours. When does it reach \(5000\)?`,
      [form(S`To solve this, we put it in the <b>form</b> \(b^{t}=c\) (the power alone), then use \(t=\log_bc=\dfrac{\log c}{\log b}\).`),
        S`<b>Goal and plan.</b> Set \(N=5000\), isolate the power, then bring the exponent down with logarithms.`,
        S`<b>Put it in the form.</b> \(400(1.15)^t=5000\). Divide by 400: \(1.15^t=12.5\).`,
        S`<b>Take logs and use the power law.</b> \(t\log1.15=\log12.5\), so \(t=\dfrac{\log12.5}{\log1.15}\approx18.07\) hours.`,
        S`<b>Table to confirm.</b> ${mt([S`\(t\) (h)`, S`\(N=400(1.15)^t\)`], [[S`\(0\)`, S`\(400\)`], [S`\(10\)`, S`\(\approx1618\)`], [S`\(18\)`, S`\(\approx4950\)`], [S`\(18.07\)`, S`\(\approx5000\)`], [S`\(19\)`, S`\(\approx5692\)`]])}`,
        S`<b>Check.</b> The population passes 5000 between 18 and 19 hours ✓`],
      S`about \(18.1\) hours`,
      plane({ view: { xmin: 0, xmax: 24, ymin: 0, ymax: 7000 }, lines: [{ m: 0, b: 5000, color: "blue", dash: true, label: "N = 5000" }], curves: [{ f: (t) => 400 * 1.15 ** t, color: "violet", label: "N = 400(1.15)ᵗ" }], points: [{ x: 18.07, y: 5000, label: "(18.07, 5000)", color: "amber" }, { x: 0, y: 400, label: "(0, 400)", color: "blue" }], step: { x: 2, y: 1000 }, xlabel: "t (h)", ylabel: "N" })],
    ["A logarithmic scale", S`One sound is \(72\) dB and another is \(58\) dB. How many times as intense is the first?`,
      [form(S`To compare, we put each intensity in the <b>power form</b> \(I=I_0\cdot10^{\beta/10}\) (the decibel formula in exponential form), then divide.`),
        S`<b>Goal and plan.</b> Every 10 dB is a factor of 10 in intensity. Turn the decibel difference into a power of 10.`,
        S`<b>Rule.</b> \(\beta=10\log\frac I{I_0}\) gives \(I=I_0\cdot10^{\beta/10}\). The ratio is \(\dfrac{10^{72/10}}{10^{58/10}}=10^{(72-58)/10}=10^{1.4}\).`,
        S`<b>Evaluate.</b> \(10^{1.4}\approx25.1\).`,
        S`<b>Table.</b> ${mt(["difference (dB)", "intensity ratio"], [[S`\(10\)`, S`\(10\)`], [S`\(14\)`, S`\(\approx25.1\)`], [S`\(20\)`, S`\(100\)`]])}`,
        S`<b>Check.</b> 14 dB lies between 10 dB and 20 dB, so the ratio must lie between 10 and 100 ✓`],
      S`about \(25\) times`,
      plane({ view: { xmin: 0, xmax: 25, ymin: 0, ymax: 120 }, curves: [{ f: (d) => 10 ** (d / 10), color: "violet", label: "ratio = 10^(Δβ/10)" }], points: [{ x: 10, y: 10, label: "(10, 10)", color: "blue" }, { x: 14, y: 25.1, label: "(14, 25.1)", color: "amber" }, { x: 20, y: 100, label: "(20, 100)", color: "blue" }], step: { x: 5, y: 20 }, xlabel: "Δβ (dB)", ylabel: "ratio" })],
  ]),

  practice([
    q("evaluate", S`Evaluate \(\log_5 0.04\).`, num(-2), "0.04 = 1/25.", [S`\(5^{-2}=\frac1{25}=0.04\).`], S`\(-2\)`),
    q("asymptote", S`What is the vertical asymptote of \(y=\log_2(3x-12)\)? Enter \(c\) in \(x=c\).`, num(4), "Factor 3.", [S`\(3(x-4)\).`], S`\(4\)`),
    q("power law", S`Evaluate \(\log_2\left(4^{10}\right)\).`, num(20), "Bring the 10 down.", [S`\(10\log_24=20\).`], S`\(20\)`),
    q("solve", S`Solve \(6^x=20\) (two decimals).`, num(L(20) / L(6), 0.01), "Take logs.", [S`\(x=\frac{\log20}{\log6}\approx1.67\).`], S`\(\approx1.67\)`),
    q("scale", S`A pH of \(4\) is how many times as acidic as a pH of \(6\)?`, choice(["100", "2", "20", "1/100"], 0), "10^(difference).", [S`\(10^2=100\).`], "100"),
  ]),

  ...hard([
    ["A graph and its inverse", S`For \(f(x)=2^{x-1}+3\): (a) find \(f^{-1}\) as a logarithm; (b) state the domain and asymptote of \(f^{-1}\); (c) find \(f^{-1}(11)\).`,
      [form(S`To find the inverse, we swap \(x\) and \(y\) and put it in the <b>form</b> \(2^{M}=(\text{expression in }x)\), the power alone; then its logarithmic form \(M=\log_2(\ldots)\) gives \(y\).`),
        S`<b>(a) Swap, then put it in the form.</b> \(x=2^{y-1}+3\Rightarrow2^{y-1}=x-3\). Logarithmic form: \(y-1=\log_2(x-3)\), so \(f^{-1}(x)=\log_2(x-3)+1\).`,
        S`<b>(b)</b> \(x-3>0\): domain \(x>3\), asymptote \(x=3\) (the image of \(y=3\)).`,
        S`<b>(c)</b> \(\log_28+1=3+1=4\).`,
        S`<b>Check:</b> \(f(4)=2^3+3=11\) ✓`],
      S`\(f^{-1}(x)=\log_2(x-3)+1\); \(x>3\); \(4\)`,
      plane({ view: { xmin: -3, xmax: 12, ymin: -3, ymax: 12 }, lines: [{ m: 1, b: 0, color: "gray", dash: true }], vlines: [va(3)], curves: [{ f: (x) => 2 ** (x - 1) + 3, color: "blue" }, { f: (x) => lg(2)(x - 3) + 1, a: 3.003, color: "violet" }], points: [{ x: 11, y: 4, label: "(11, 4)", color: "violet" }, { x: 4, y: 11, label: "(4, 11)", color: "blue" }], step: { x: 1, y: 1 } })],
    ["Earthquake energy", S`Two earthquakes differ in magnitude by \(1.5\). (a) How many times as intense is the larger? (b) What magnitude difference makes one quake \(1000\) times as intense as another?`,
      [form(S`To answer both parts, we put each intensity in the <b>power form</b> \(I=I_0\cdot10^{M}\). A difference \(d\) in magnitude then gives the ratio \(10^{d}\), and the question "which \(d\) gives 1000?" is the common-base form \(10^d=10^3\).`),
        S`<b>(a)</b> \(\dfrac{I_0\cdot10^{M+1.5}}{I_0\cdot10^{M}}=10^{1.5}\approx31.6\).`,
        S`<b>(b) Common-base form.</b> \(10^d=1000=10^3\), so \(d=3\).`,
        S`<b>Check (a):</b> \(1.5\) is halfway between \(1\) and \(2\) on the log scale, and \(31.6\) is the geometric middle of \(10\) and \(100\) (\(\sqrt{1000}\approx31.6\)) ✓`],
      S`(a) about \(31.6\) times (b) \(3\)`],
  ], [
    q("hard", S`Find \(x\) if \(\log_x 27=\frac32\).`, num(9), "x^(3/2) = 27.", [S`\(x=27^{2/3}=9\).`], S`\(9\)`),
    q("hard", S`How long does \(1.06^t=3\) take? (two decimals)`, num(L(3) / L(1.06), 0.01), "t = log 3 / log 1.06.", [S`\(\approx18.85\).`], S`\(\approx18.85\)`),
    q("hard", S`Find the x-intercept of \(y=\log_2(x+5)-3\).`, num(3), "log₂(x + 5) = 3.", [S`\(x+5=8\).`], S`\(3\)`),
  ]),

  wrapUp({
    qas: [
      ["What is the one idea of the chapter?", "A logarithm is an exponent: log_b x = y means bʸ = x."],
      ["How do the graphs of bˣ and log_b x relate?", "They are reflections in y = x; their asymptotes and intercepts swap."],
      ["How do I read a transformed log graph?", "VA x = d, domain from k(x − d) > 0, map (x, y) → (x/k + d, ay + c)."],
      ["When do I use the power law?", "To bring an exponent down: evaluating, change of base, and solving bˣ = c."],
      ["What does a difference of 2 mean on a log scale?", "A factor of 10² = 100 (for decibels, a difference of 20 dB)."],
    ],
    summary: [
      "Inverse of bˣ is log_b x; reflect in y = x.",
      "log_b x = y ⇔ bʸ = x; argument > 0.",
      "y = a log_b(k(x − d)) + c: VA x = d.",
      "log_b xⁿ = n log_b x; log_b x = log x / log b.",
      "Log scales: difference d ↔ ratio 10^d.",
    ],
    next: "Chapter 7 solves exponential and logarithmic equations with the product, quotient and power laws.",
  }),
];
