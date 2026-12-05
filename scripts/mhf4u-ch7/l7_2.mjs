// MHF4U 7.2 — Solving Exponential Equations (old 4.3, rebuilt): choosing a method, isolating the power,
// different bases on each side, equations quadratic in form (rejecting impossible roots), and graphical checks.
import { intro, section, keyIdea, widget, examples, practice, wrapUp, watchOut, table, q, num, choice, hard, plane, roots, form } from "./lib.mjs";
import { mt } from "../mhf4u-ch6/extab.mjs";

export const TITLE = "7.2 Solving Exponential Equations";
export const ID = "7f000088-f05d-406f-95ec-363c5dc6b872";

const S = String.raw;
const L = Math.log10;
export const blocks = () => [
  intro({
    icon: "🧮",
    title: "Solving Exponential Equations",
    overview: S`In 7.1 every equation could be rewritten with a common base. Most real equations cannot: \(5^x=120\) has no whole-number base that fits both sides. Logarithms handle every case. This lesson builds a complete strategy: isolate the power, take the logarithm of both sides, bring exponents down with the power law, and solve. It also covers equations with different bases on each side and equations that are quadratic in disguise.`,
    goals: [
      "decide whether to use a common base or logarithms;",
      "isolate the power before taking logarithms;",
      "solve equations with different bases on each side;",
      "solve equations that are quadratic in form, rejecting impossible values of \\(b^x\\);",
      "check solutions algebraically and with a graph.",
    ],
    curriculum: "A3.2 (solve exponential equations in one variable by determining a common base and by using logarithms, recognizing that logarithms base 10 are commonly used)",
    prior: [
      [S`Solve \(2^{x}=2^7\).`, S`\(x=7\).`],
      [S`Rewrite \(\log(a^n)\) with the power law.`, S`\(n\log a\).`],
      [S`Factor \(u^2-7u+12\).`, S`\((u-3)(u-4)\).`],
    ],
    words: [
      ["Take logs of both sides", "apply \\(\\log\\) to both sides of an equation (allowed because both sides are positive)", "\\(5^x=120\\Rightarrow x\\log5=\\log120\\)"],
      ["Exact answer", "an answer written with logarithms, not rounded", "\\(x=\\dfrac{\\log120}{\\log5}\\)"],
      ["Quadratic in form", "an equation that becomes quadratic after a substitution", "\\(9^x-5\\cdot3^x+6=0,\\ u=3^x\\)"],
      ["Inadmissible root", "a value of \\(u=b^x\\) that is zero or negative, so no \\(x\\) gives it", "\\(2^x=-3\\)"],
    ],
  }),

  section("📌 A strategy for every exponential equation", S`
  ${table(["Step", "What to do", "Why"], [
    ["1", "Isolate the power \\(b^{(\\ldots)}\\)", "the logarithm laws apply to a single power, not to a sum"],
    ["2", "Common base? Equate exponents.", "exact, no calculator (7.1)"],
    ["3", "Otherwise take \\(\\log\\) of both sides", "both sides are positive, and \\(\\log\\) is one-to-one"],
    ["4", "Bring every exponent down (power law)", "the unknown is no longer in an exponent"],
    ["5", "Solve the linear (or quadratic) equation", "ordinary algebra"],
    ["6", "Check: estimate, substitute, or graph", "catches slips and impossible roots"],
  ])}
  ${keyIdea(S`If \(b^x=c\) with \(c>0\), then \[x=\frac{\log c}{\log b}.\] If \(c\le0\) there is <b>no solution</b>, because \(b^x>0\) for every \(x\).`)}`),

  widget("ibExpSolve", { init: [3, 20] }),

  section("📌 Equations that are quadratic in form", S`
  <p>\(9^x=(3^2)^x=(3^x)^2\). So \(9^x-5\cdot3^x+6=0\) is a quadratic in \(u=3^x\): \(u^2-5u+6=0\). Solve for \(u\), then solve \(3^x=u\) for each value. A negative or zero \(u\) gives no solution.</p>
  ${plane({ view: { xmin: -2, xmax: 2, ymin: -1.5, ymax: 3 }, curves: [{ f: (x) => 9 ** x - 5 * 3 ** x + 6, color: "violet", label: "y = 9ˣ − 5·3ˣ + 6" }], points: [{ x: L(2) / L(3), y: 0, label: "(0.63, 0)", color: "amber" }, { x: 1, y: 0, label: "(1, 0)", color: "amber" }], step: { x: 0.5, y: 0.5 } }, "y = 9ˣ − 5·3ˣ + 6 crosses the x-axis twice: x = log 2/log 3 ≈ 0.63 and x = 1.")}
  ${watchOut([
    "Take logs only after the power is alone: log(3·2ˣ + 5) is NOT log 3 + x log 2 + log 5.",
    "Bring the whole exponent down in brackets: log 6ˣ⁺¹ = (x + 1) log 6.",
    "log 120 / log 5 is not log(120/5) and not log 120 − log 5.",
    "bˣ = 0 and bˣ = −3 have no solution; reject those values of u.",
    "Keep the exact form until the last step, then round once.",
  ])}`),

  examples([
    ["Choose the method", S`Solve \(5^x=125\) and \(5^x=120\). Explain why the methods differ.`,
      [form(S`To solve each one, we put it in the <b>form</b> \(b^{x}=c\). If \(c\) is a power of \(b\), use the common-base form \(b^x=b^k\), so \(x=k\). If not, write it in <b>logarithmic form</b> \(x=\log_b c\) and evaluate with \(\log_b c=\dfrac{\log c}{\log b}\).`),
        S`<b>Question to ask.</b> The unknown is in an exponent. First ask: can both sides be written as powers of the same base? If yes, equate exponents. If no, use logarithms.`,
        S`<b>First equation.</b> \(125=5\times5\times5=5^3\), so \(5^x=5^3\). Both sides are single powers of \(5\), so \(x=3\) exactly.`,
        S`<b>Second equation.</b> \(5^2=25\) and \(5^3=125\), so \(120\) is not a whole power of \(5\). A common base does not help, so write it in logarithmic form: \(5^x=120\iff x=\log_5120\). To evaluate it, take the logarithm of both sides: \(\log5^x=\log120\).`,
        S`<b>Power law.</b> The exponent comes down as a multiplier: \(x\log5=\log120\). Now \(x\) is no longer in an exponent.`,
        S`<b>Divide by \(\log5\).</b> \(x=\dfrac{\log120}{\log5}\approx\dfrac{2.0792}{0.6990}\approx2.9746\).`,
        S`<b>Table.</b> The powers of \(5\) on either side of \(120\) trap the answer. ${mt([S`\(x\)`, S`\(5^x\)`, "compared with 120"], [[S`\(2\)`, S`\(25\)`, "too small"], [S`\(2.9746\)`, S`\(120.0\)`, "equal ✓"], [S`\(3\)`, S`\(125\)`, "too big"]])}`,
        S`<b>Check by estimating.</b> \(120\) is just below \(125=5^3\), so \(x\) should be just below \(3\) ✓. Substituting, \(5^{2.9746}\approx120.0\) ✓. The graph shows the two solutions side by side.`],
      S`\(x=3\); \(x=\dfrac{\log120}{\log5}\approx2.9746\)`,
      plane({ view: { xmin: -1, xmax: 3.5, ymin: -10, ymax: 160 }, curves: [{ f: (x) => 5 ** x, color: "violet", label: "y = 5ˣ" }], lines: [{ m: 0, b: 120, color: "blue", dash: true, label: "y = 120" }], points: [{ x: 3, y: 125, label: "(3, 125)", color: "amber" }, { x: 2.9746, y: 120, label: "(2.97, 120)", color: "blue" }], step: { x: 0.5, y: 20 } })],
    ["Isolate the power first", S`Solve \(3(2)^{x-1}+5=50\) to four decimals.`,
      [form(S`To solve this, we put it in the <b>form</b> \(b^{M}=c\) (the power alone on one side), then use the logarithmic form \(M=\log_b c\). The power law applies to a single power, and the logarithm of a sum does not split, so \(\log\big(3(2)^{x-1}+5\big)\) cannot be simplified: the power must be alone first.`),
        S`<b>Put it in the form.</b> Undo the operations in reverse order. Subtract \(5\) from both sides: \(3(2)^{x-1}=45\). Divide by \(3\): \[2^{x-1}=15.\]`,
        S`<b>Is there a common base?</b> \(2^3=8\) and \(2^4=16\), so \(15\) is not a power of \(2\). Use logarithms.`,
        S`<b>Logarithmic form.</b> \(x-1=\log_215\). To evaluate, take logs of both sides; the whole exponent comes down, in brackets: \((x-1)\log2=\log15\).`,
        S`<b>Solve.</b> Divide by \(\log2\): \(x-1=\dfrac{\log15}{\log2}\approx3.9069\). Add \(1\): \(x\approx4.9069\).`,
        S`<b>Table.</b> Work outward from the power: first \(2^{x-1}\), then times \(3\), then plus \(5\). ${mt([S`\(x\)`, S`\(2^{x-1}\)`, S`\(3(2)^{x-1}+5\)`], [[S`\(4\)`, S`\(8\)`, S`\(29\)`], [S`\(4.9069\)`, S`\(15.0\)`, S`\(50.0\) ✓`], [S`\(5\)`, S`\(16\)`, S`\(53\)`]])}`,
        S`<b>Check.</b> \(2^{3.9069}\approx15.0\), so the left side is \(3(15)+5=50\) ✓. On the graph, the curve meets \(y=50\) once, near \(x=4.91\) ✓`],
      S`\(x=1+\dfrac{\log15}{\log2}\approx4.9069\)`,
      plane({ view: { xmin: -1, xmax: 6, ymin: -5, ymax: 70 }, curves: [{ f: (x) => 3 * 2 ** (x - 1) + 5, color: "violet", label: "y = 3(2)ˣ⁻¹ + 5" }], lines: [{ m: 0, b: 50, color: "blue", dash: true, label: "y = 50" }, { m: 0, b: 5, color: "red", dash: true, label: "asymptote y = 5" }], points: [{ x: 1, y: 8, label: "(1, 8)", color: "violet" }, { x: 4, y: 29, label: "(4, 29)", color: "violet" },{ x: 4.9069, y: 50, label: "(4.91, 50)", color: "amber" }], step: { x: 1, y: 10 } })],
    ["Different bases on each side", S`Solve \(6^{x+1}=4^{2x}\).`,
      [form(S`To solve this, we put it in the <b>linear form</b> \(x\cdot(\text{number})=\text{number}\). Since \(6\) and \(4\) are not powers of one integer, take \(\log\) of both sides: \(a^{M}=b^{N}\) becomes \(M\log a=N\log b\), where \(\log a\) and \(\log b\) are just numbers.`),
        S`<b>Take logs, then use the power law on both sides.</b> \((x+1)\log6=2x\log4\). Here \(\log6\) and \(\log4\) are just numbers.`,
        S`<b>Expand the bracket.</b> \(x\log6+\log6=2x\log4\).`,
        S`<b>Put it in the linear form.</b> Collect the \(x\)-terms on one side. Subtract \(x\log6\): \(\log6=2x\log4-x\log6\). Factor out \(x\): \[x(2\log4-\log6)=\log6.\]`,
        S`<b>Divide.</b> \(x=\dfrac{\log6}{2\log4-\log6}\approx\dfrac{0.77815}{0.42597}\approx1.8268\).`,
        S`<b>Table.</b> At \(x=1\) the left side is bigger; at \(x=2\) the right side is bigger. So the curves cross between them, at \(x\approx1.83\). ${mt([S`\(x\)`, S`\(6^{x+1}\)`, S`\(4^{2x}\)`, "larger side"], [[S`\(1\)`, S`\(36\)`, S`\(16\)`, "left"], [S`\(1.8268\)`, S`\(158.4\)`, S`\(158.4\)`, "equal ✓"], [S`\(2\)`, S`\(216\)`, S`\(256\)`, "right"]])}`,
        S`<b>Check.</b> \(6^{2.8268}\approx158.4\) and \(4^{3.6536}\approx158.4\) ✓. The graph shows the curves crossing at this height.`],
      S`\(x=\dfrac{\log6}{2\log4-\log6}\approx1.8268\)`,
      plane({ view: { xmin: -1, xmax: 2.5, ymin: -20, ymax: 300 }, curves: [{ f: (x) => 6 ** (x + 1), color: "violet", label: "y = 6ˣ⁺¹" }, { f: (x) => 4 ** (2 * x), color: "blue", label: "y = 4²ˣ" }], points: [{ x: 1, y: 36, label: "(1, 36)", color: "violet" }, { x: 2, y: 256, label: "(2, 256)", color: "blue" },{ x: 1.827, y: 158.4, label: "(1.83, 158.4)", color: "amber" }], step: { x: 0.5, y: 50 } })],
    ["Quadratic in form", S`Solve \(9^x-5\cdot3^x+6=0\).`,
      [form(S`To solve this, we put it in the <b>quadratic form</b> \(a\,n^{2x}+b\,n^{x}+c=0\). Because \(n^{2x}=(n^x)^2\), this is an ordinary quadratic in the single quantity \(n^x\). (Logs cannot be used directly: the left side is a sum of three terms, and \(\log\) of a sum does not split.)`),
        S`<b>Put it in the form.</b> Write \(9\) as a power of \(3\): \(9=3^2\), so \(9^x=(3^2)^x=3^{2x}\). The equation becomes \[3^{2x}-5\cdot3^{x}+6=0,\] which is the form with \(n=3\), \(a=1\), \(b=-5\), \(c=6\).`,
        S`<b>Substitute.</b> Let \(u=3^x\). Then \(3^{2x}=(3^x)^2=u^2\), and the equation is the quadratic \[u^2-5u+6=0.\] Two numbers with product \(6\) and sum \(-5\) are \(-2\) and \(-3\): \((u-2)(u-3)=0\), so \(u=2\) or \(u=3\). Since \(u=3^x\) must be positive, test each value: both \(2\) and \(3\) are positive, so both are kept.`,
        S`<b>Back-substitute and solve.</b> Each value of \(u\) gives an exponential equation; write it in logarithmic form (\(n^x=u\iff x=\log_n u\)). \[u=3:\ 3^x=3\Rightarrow x=\log_33=1.\] \[u=2:\ 3^x=2\Rightarrow x=\log_32=\frac{\log2}{\log3}\approx0.6309.\]`,
        S`<b>Table.</b> Evaluating the left side shows where it is zero, and that it dips below zero between the two roots. ${mt([S`\(x\)`, S`\(u=3^x\)`, S`\(9^x=u^2\)`, S`\(u^2-5u+6\)`], [[S`\(0\)`, S`\(1\)`, S`\(1\)`, S`\(2\)`], [S`\(0.6309\)`, S`\(2\)`, S`\(4\)`, S`\(0\) ✓`], [S`\(0.8\)`, S`\(2.408\)`, S`\(5.799\)`, S`\(-0.242\)`], [S`\(1\)`, S`\(3\)`, S`\(9\)`, S`\(0\) ✓`]])}`,
        S`<b>Check.</b> \(x=1\): \(9-15+6=0\) ✓. \(x\approx0.6309\): here \(3^x=2\) and \(9^x=4\), so \(4-10+6=0\) ✓. The graph crosses the \(x\)-axis at exactly these two places.`],
      S`\(x=1\) or \(x=\dfrac{\log2}{\log3}\approx0.6309\)`,
      plane({ view: { xmin: -1.5, xmax: 1.6, ymin: -1, ymax: 5 }, curves: [{ f: (x) => 9 ** x - 5 * 3 ** x + 6, color: "violet", label: "y = 9ˣ − 5·3ˣ + 6" }], lines: [{ m: 0, b: 6, color: "red", dash: true, label: "asymptote y = 6" }], points: [{ x: 0.6309, y: 0, label: "(0.63, 0)", color: "amber" }, { x: 1, y: 0, label: "(1, 0)", color: "amber" }], step: { x: 0.5, y: 1 } })],
    ["Reject an impossible root", S`Solve \(4^x-2^{x+1}-15=0\).`,
      [form(S`To solve this, we put it in the <b>quadratic form</b> \(a\,n^{2x}+b\,n^{x}+c=0\), a quadratic in \(n^x\). Then let \(u=n^x\), solve for \(u\), keep only \(u>0\) (because \(n^x>0\) for every \(x\)), and back-substitute with \(x=\log_n u\).`),
        S`<b>Put it in the form.</b> \(4^x=(2^2)^x=2^{2x}\), and by the exponent law \(2^{x+1}=2^x\cdot2=2\cdot2^x\). The equation becomes \[2^{2x}-2\cdot2^{x}-15=0,\] the form with \(n=2\), \(a=1\), \(b=-2\), \(c=-15\).`,
        S`<b>Substitute.</b> Let \(u=2^x\), so \(2^{2x}=u^2\): \(u^2-2u-15=0\). Two numbers with product \(-15\) and sum \(-2\) are \(-5\) and \(3\): \((u-5)(u+3)=0\), so \(u=5\) or \(u=-3\). Test each value: \(u\) stands for \(2^x\), and a power of \(2\) is positive for every \(x\). So \(2^x=-3\) has no solution, and \(u=-3\) is rejected.`,
        S`<b>Table of the two values of \(u\).</b> ${mt([S`\(u\)`, S`\(2^x=u\)`, "possible?", "result"], [[S`\(5\)`, S`\(2^x=5\)`, "yes, 5 > 0", S`\(x=\frac{\log5}{\log2}\)`], [S`\(-3\)`, S`\(2^x=-3\)`, "no, 2ˣ > 0 always", "rejected"]], 2)}`,
        S`<b>Back-substitute.</b> \(u=5\) gives \(2^x=5\), so in logarithmic form \(x=\log_25=\dfrac{\log5}{\log2}\approx2.3219\).`,
        S`<b>Check.</b> If \(2^x=5\), then \(4^x=25\) and \(2^{x+1}=10\), so \(25-10-15=0\) ✓.`,
        S`<b>Why the graph agrees.</b> As \(x\to-\infty\), both powers shrink to \(0\) and the expression approaches \(-15\), the dashed line. The curve crosses the \(x\)-axis only once.`],
      S`\(x=\dfrac{\log5}{\log2}\approx2.3219\) (one solution)`,
      plane({ view: { xmin: -2, xmax: 3, ymin: -20, ymax: 30 }, curves: [{ f: (x) => 4 ** x - 2 ** (x + 1) - 15, color: "violet", label: "y = 4ˣ − 2ˣ⁺¹ − 15" }], lines: [{ m: 0, b: -15, color: "red", dash: true, label: "asymptote y = −15" }], points: [{ x: 0, y: -16, label: "(0, −16)", color: "violet" }, { x: 2.322, y: 0, label: "(2.32, 0)", color: "amber" }], step: { x: 1, y: 5 } })],
  ]),

  practice([
    q("solve", S`Solve \(7^x=60\) to two decimals.`, num(L(60) / L(7), 0.01), "Take logs of both sides.", [S`\(x=\frac{\log60}{\log7}\approx2.10\).`], S`\(\approx2.10\)`),
    q("isolate", S`Solve \(2\cdot5^{x}-3=47\).`, num(2), "Isolate 5ˣ first; then look for a common base.", [S`\(2\cdot5^x=50\Rightarrow5^x=25=5^2\).`], S`\(2\)`),
    q("two bases", S`Solve \(3^{x+2}=7^{x}\) to two decimals.`, num(2 * L(3) / (L(7) - L(3)), 0.01), "(x + 2) log 3 = x log 7.", [S`\(x=\frac{2\log3}{\log7-\log3}\approx2.59\).`], S`\(\approx2.59\)`),
    q("no solution", S`Which equation has no real solution?`, choice(["3ˣ = −9", "3ˣ = 0.5", "3⁻ˣ = 9", "(1/3)ˣ = 9"], 0), "Powers of a positive base are always positive.", [S`\(3^x>0\), so it can never equal \(-9\).`], S`\(3^x=-9\)`),
    q("quadratic form", S`Solve \(4^x-3\cdot2^x-4=0\).`, num(2), "Let u = 2ˣ.", [S`\(u^2-3u-4=(u-4)(u+1)=0\); \(u=-1\) is impossible, so \(2^x=4\).`], S`\(2\)`),
  ]),

  ...hard([
    ["When do two populations meet?", S`Town A has \(500\) people growing \(8\%\) a year; town B has \(800\) growing \(3\%\) a year. When are they equal?`,
      [form(S`To solve this, we put it in the <b>form</b> \(b^{t}=c\) (one power alone), by collecting both powers on one side with \(\dfrac{p^t}{q^t}=\left(\dfrac pq\right)^t\). Then \(t=\log_bc=\dfrac{\log c}{\log b}\).`),
        S`<b>Define and write the models.</b> A grows by a factor of \(1.08\) a year from \(500\); B by \(1.03\) from \(800\): \(A=500(1.08)^t\), \(B=800(1.03)^t\). Equal populations means \(500(1.08)^t=800(1.03)^t\).`,
        S`<b>Put it in the form \(b^t=c\).</b> Divide both sides by \(500\) and by \(1.03^t\): \(\dfrac{1.08^t}{1.03^t}=\dfrac{800}{500}\), so \[\left(\dfrac{1.08}{1.03}\right)^t=1.6.\]`,
        S`<b>Logarithmic form.</b> \(t=\log_{1.08/1.03}1.6=\dfrac{\log1.6}{\log(1.08/1.03)}\approx\dfrac{0.20412}{0.02059}\approx9.92\) years.`,
        S`<b>Check:</b> \(500(1.08)^{9.92}\approx1072\) and \(800(1.03)^{9.92}\approx1072\) ✓`],
      S`after about \(9.9\) years`,
      plane({ view: { xmin: -1, xmax: 16, ymin: 0, ymax: 1800 }, curves: [{ f: (t) => 500 * 1.08 ** t, a: 0, color: "violet", label: "A = 500(1.08)ᵗ" }, { f: (t) => 800 * 1.03 ** t, a: 0, color: "blue", label: "B = 800(1.03)ᵗ" }], points: [{ x: 0, y: 500, label: "(0, 500)", color: "violet" }, { x: 0, y: 800, label: "(0, 800)", color: "blue" },{ x: 9.92, y: 1072, label: "(9.92, 1072)", color: "amber" }], step: { x: 2, y: 200 } })],
    ["A leading coefficient", S`Solve \(2^{2x+1}-7\cdot2^x+3=0\).`,
      [form(S`To solve this, we put it in the <b>quadratic form</b> \(a\,n^{2x}+b\,n^{x}+c=0\), this time with a leading coefficient \(a\ne1\). Then \(u=n^x\), solve, keep \(u>0\), and back-substitute with \(x=\log_nu\).`),
        S`<b>Put it in the form.</b> By the exponent law, \(2^{2x+1}=2^{2x}\cdot2^1=2\cdot2^{2x}\). The equation becomes \[2\cdot2^{2x}-7\cdot2^{x}+3=0,\] the form with \(n=2\), \(a=2\), \(b=-7\), \(c=3\).`,
        S`<b>Substitute.</b> Let \(u=2^x\), so \(2^{2x}=u^2\): \(2u^2-7u+3=0\). Factor by grouping: \(ac=6\), and two numbers with product \(6\) and sum \(-7\) are \(-1\) and \(-6\): \(2u^2-u-6u+3=u(2u-1)-3(2u-1)=(2u-1)(u-3)=0\). So \(u=\frac12\) or \(u=3\); both are positive, so both are kept.`,
        S`<b>Back-substitute and solve.</b> \(u=\frac12\): \(2^x=\frac12\Rightarrow x=\log_2\frac12=-1\) (because \(2^{-1}=\frac12\)). \(u=3\): \(2^x=3\Rightarrow x=\log_23=\dfrac{\log3}{\log2}\approx1.585\).`,
        S`<b>Check \(x=-1\):</b> \(2^{-1}-7(0.5)+3=0.5-3.5+3=0\) ✓. <b>Check \(x\approx1.585\):</b> \(2(9)-21+3=0\) ✓`],
      S`\(x=-1\) or \(x\approx1.585\)`],
  ], [
    q("hard", S`Solve \(25^x-6\cdot5^x+5=0\). Enter both roots.`, roots(0, 1), "Let u = 5ˣ.", [S`\((u-1)(u-5)=0\Rightarrow5^x=1\) or \(5^x=5\).`], S`\(x=0,\ 1\)`),
    q("hard", S`When does \(1000(1.06)^t=1500(1.025)^t\)? (two decimals)`, num(L(1.5) / L(1.06 / 1.025), 0.01), "(1.06/1.025)ᵗ = 1.5.", [S`\(t=\frac{\log1.5}{\log(1.06/1.025)}\approx12.08\).`], S`\(\approx12.08\)`),
    q("hard", S`Solve \(5^{2x}=3^{x+4}\) to three decimals.`, num(4 * L(3) / (2 * L(5) - L(3)), 0.002), "2x log 5 = (x + 4) log 3.", [S`\(x=\frac{4\log3}{2\log5-\log3}\approx2.073\).`], S`\(\approx2.073\)`),
  ]),

  wrapUp({
    qas: [
      ["When do I use logs instead of a common base?", "When the two sides cannot be written as powers of one base, such as 5ˣ = 120."],
      ["Why isolate the power first?", "The log laws work on a single power; log of a sum does not split."],
      ["How do I handle 6ˣ⁺¹ = 4²ˣ?", "Take logs, bring both exponents down, collect the x-terms, and factor out x."],
      ["How do I spot a quadratic in form?", "Look for b²ˣ = (bˣ)² together with bˣ, then let u = bˣ."],
      ["Why reject u = −3?", "bˣ is positive for every x, so it can never be −3."],
    ],
    summary: [
      "Isolate, take logs, bring exponents down, solve, check.",
      "bˣ = c ⇒ x = log c / log b (c > 0).",
      "Different bases: collect x-terms and factor.",
      "Quadratic in form: u = bˣ; reject u ≤ 0.",
    ],
    next: "7.3 adds the product and quotient laws, so sums and differences of logarithms can be combined.",
  }),
];
