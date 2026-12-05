// MHF4U 6.3 — Transformations of Logarithmic Functions (rebuilt from old 4.2): key features of y = log_b x,
// the four parameters of y = a log_b(k(x − d)) + c, the point mapping, and equations from graphs.
import { intro, section, keyIdea, widget, examples, practice, wrapUp, watchOut, table, q, num, choice, hard, plane, form } from "./lib.mjs";
import { mt } from "./extab.mjs";

export const TITLE = "6.3 Transformations of Logarithmic Functions";
export const ID = "afa58b5f-6c0e-4716-8075-e6fd2d575864";

const S = String.raw;
const lg = (b) => (x) => Math.log(x) / Math.log(b);
const st = { x: 1, y: 1 };
const va = (x) => ({ x, color: "red", dash: true });
export const blocks = () => [
  intro({
    icon: "📈",
    title: "Transformations of Logarithmic Functions",
    overview: S`The graph of \(y=\log_b x\) has a vertical asymptote at \(x=0\), passes through \((1,0)\) and \((b,1)\), and rises slowly forever when \(b>1\). Every other logarithmic graph is this one stretched, reflected and shifted: \(y=a\log_b\big(k(x-d)\big)+c\). The same rules you used for every other function family apply, and the asymptote moves with the horizontal shift.`,
    goals: [
      "state the key features of \\(y=\\log_b x\\);",
      "describe the effect of \\(a\\), \\(k\\), \\(d\\) and \\(c\\);",
      "map key points with \\((x,y)\\to\\left(\\frac xk+d,\\ ay+c\\right)\\);",
      "state the domain, range and asymptote of a transformed logarithm;",
      "write the equation of a logarithmic graph.",
    ],
    curriculum: "A2.1 (graph logarithmic functions and identify key features), A2.3 (transformations of logarithmic functions)",
    prior: [
      [S`Evaluate \(\log_2 8\) and \(\log_2\frac12\).`, S`\(3\) and \(-1\).`],
      [S`What does \(y=f(x-3)+2\) do to \(y=f(x)\)?`, S`Right 3, up 2.`],
      [S`What does \(y=f(2x)\) do?`, S`Horizontal compression by \(\frac12\).`],
    ],
    words: [
      ["Vertical asymptote", "a vertical line the graph approaches but never reaches", "\\(x=0\\) for \\(y=\\log x\\)"],
      ["Domain", "the allowed inputs; the argument must be positive", "\\(x>0\\)"],
      ["Key points", "easy points to transform, e.g. \\((\\frac1b,-1),(1,0),(b,1)\\)", "\\((\\frac12,-1),(1,0),(2,1)\\)"],
      ["Mapping rule", "\\((x,y)\\to(\\frac xk+d,\\ ay+c)\\)", "where each point moves"],
    ],
  }),

  section("📌 The parent graph y = log_b x", S`
  ${table(["Feature", "\\(y=\\log_b x\\), \\(b>1\\)"], [["domain", "\\(x>0\\)"], ["range", "all real numbers"], ["x-intercept", "\\(1\\)"], ["vertical asymptote", "\\(x=0\\)"], ["key points", "\\(\\left(\\frac1b,-1\\right),\\ (1,0),\\ (b,1)\\)"], ["behaviour", "increasing, slower and slower"]])}
  ${plane({ view: { xmin: -1, xmax: 11, ymin: -4, ymax: 4 }, vlines: [va(0)], curves: [{ f: lg(2), a: 0.01, color: "violet" }, { f: Math.log10, a: 0.01, color: "blue" }], points: [{ x: 2, y: 1, label: "(2, 1)", color: "violet" }, { x: 10, y: 1, label: "(10, 1)", color: "blue" }, { x: 1, y: 0, label: "(1, 0)", color: "amber" }], step: st }, "y = log₂ x (violet) and y = log x (blue): both pass through (1, 0) with asymptote x = 0.")}`),

  section("📌 The four parameters", S`
  ${table(["In \\(y=a\\log_b\\big(k(x-d)\\big)+c\\)", "Effect", "Changes"], [
    ["\\(a\\)", "vertical stretch by \\(|a|\\); reflect in the x-axis if \\(a<0\\)", "y-coordinates \\(\\times a\\)"],
    ["\\(k\\)", "horizontal stretch by \\(\\frac1{|k|}\\); reflect in the y-axis if \\(k<0\\)", "x-coordinates \\(\\div k\\)"],
    ["\\(d\\)", "shift right \\(d\\) (left if \\(d<0\\))", "asymptote becomes \\(x=d\\)"],
    ["\\(c\\)", "shift up \\(c\\) (down if \\(c<0\\))", "y-coordinates \\(+c\\)"],
  ])}
  ${keyIdea(S`Mapping rule: \[(x,\,y)\ \longrightarrow\ \left(\frac xk+d,\ ay+c\right)\] Domain: the argument must be positive, \(k(x-d)>0\). For \(k>0\) that means \(x>d\).`)}`),

  widget("ibLogGraph", { init: [2, 3, -1] }),

  section("📌 Watch out", watchOut([
    "Factor k out first: log(2x − 6) = log(2(x − 3)), so d = 3, not 6.",
    "The vertical asymptote moves only with d (x = d); c moves the graph up but not the asymptote.",
    "A negative k flips the graph to the left of the asymptote: the domain becomes x < d.",
    "Apply stretches and reflections before translations when mapping points.",
    "Check the domain by testing the argument at one point: it must be positive.",
  ])),

  examples([
    ["Key features of a parent graph", S`State the domain, range, intercept, asymptote and key points of \(y=\log_3 x\), and sketch it.`,
      [form(S`To find the features, we put the function in <b>exponential form</b>: \(y=\log_3x\iff3^y=x\). So it is the inverse of \(y=3^x\), and every point and feature is the swap \((a,b)\to(b,a)\) of the exponential's.`),
        S`<b>Goal and plan.</b> We need every feature of \(y=\log_3x\). The fastest route is through its inverse, \(y=3^x\), whose features we already know: an inverse swaps every input with its output, so every feature of \(y=3^x\) reappears with \(x\) and \(y\) exchanged.`,
        S`<b>Table of \(y=3^x\), then swap the columns.</b> Choose easy exponents and compute the powers of 3. Swapping the two columns gives points of \(y=\log_3x\), because \(\log_3x\) answers the question "3 to what power gives \(x\)?" ${mt([S`\(x\)`, S`\(y=3^x\)`, S`\(x\)`, S`\(y=\log_3x\)`], [[S`\(-1\)`, S`\(\frac13\)`, S`\(\frac13\)`, S`\(-1\)`], [S`\(0\)`, S`\(1\)`, S`\(1\)`, S`\(0\)`], [S`\(1\)`, S`\(3\)`, S`\(3\)`, S`\(1\)`], [S`\(2\)`, S`\(9\)`, S`\(9\)`, S`\(2\)`]], 2)}`,
        S`<b>Domain and range.</b> \(y=3^x\) accepts every real \(x\) and gives only positive outputs. After the swap, \(y=\log_3x\) accepts only positive inputs, \(x>0\), and gives every real number as output.`,
        S`<b>Intercept and asymptote.</b> The y-intercept \((0,1)\) of \(y=3^x\) becomes the x-intercept \((1,0)\). Its horizontal asymptote \(y=0\) becomes the vertical asymptote \(x=0\): as \(x\to0^+\), \(\log_3x\) falls without bound.`,
        S`<b>Shape.</b> \(3^x\) increases, and a reflection in \(y=x\) keeps the direction, so \(\log_3x\) also increases, but more and more slowly: to raise \(y\) by 1 you must multiply \(x\) by 3.`,
        S`<b>Check.</b> \((9,2)\) from the table: \(3^2=9\), so \(\log_39=2\) ✓`],
      S`domain \(x>0\), range \(\mathbb R\), x-intercept \(1\), VA \(x=0\); points \(\left(\frac13,-1\right),(1,0),(3,1),(9,2)\)`,
      plane({ view: { xmin: -3, xmax: 10, ymin: -3, ymax: 10 }, lines: [{ m: 1, b: 0, color: "gray", dash: true, label: "y = x" }], vlines: [va(0)], curves: [{ f: (x) => 3 ** x, b: 2.1, color: "blue", label: "y = 3ˣ" }, { f: lg(3), a: 0.01, color: "violet", label: "y = log₃ x" }], points: [{ x: 1 / 3, y: -1, label: "(⅓, −1)", color: "violet" }, { x: 1, y: 0, label: "(1, 0)", color: "violet" }, { x: 3, y: 1, label: "(3, 1)", color: "violet" }, { x: 9, y: 2, label: "(9, 2)", color: "violet" }, { x: 2, y: 9, label: "(2, 9)", color: "blue" }], step: st })],
    ["Two translations", S`Graph \(y=\log_2(x-3)+1\). Make a table for the parent and for the image, and state the asymptote, domain and range.`,
      [form(S`To graph it, we put it in the <b>transformation form</b> \(y=a\log_b\big(k(x-d)\big)+c\). Each parent point then moves by the mapping rule \((x,y)\to\left(\frac xk+d,\ ay+c\right)\).`),
        S`<b>Goal and plan.</b> Start from the parent \(y=\log_2x\), find the parameters, write the mapping rule, and use it to move a table of key points.`,
        S`<b>Put it in the form.</b> \(y=1\cdot\log_2\big(1(x-3)\big)+1\), so \(a=1\), \(k=1\), \(d=3\), \(c=1\).`,
        S`<b>Why \(d=3\) means 3 to the right.</b> The parent reaches the value \(\log_2 1=0\) when its input is 1. The new function needs \(x-3=1\), that is \(x=4\), to reach the same value. Every input must be 3 larger to produce the same output, so every point moves 3 right. The \(+1\) is added after the logarithm, so every output is 1 larger: up 1.`,
        S`<b>Mapping rule.</b> \((x,\,y)\to(x+3,\ y+1)\).`,
        S`<b>Tables.</b> The parent's key points are powers of 2, so \(\log_2x\) is easy to read. Then add 3 to each \(x\) and 1 to each \(y\). ${mt([S`\(x\)`, S`\(y=\log_2x\)`, S`\(x+3\)`, S`\(y+1\)`], [[S`\(\frac12\)`, S`\(-1\)`, S`\(3.5\)`, S`\(0\)`], [S`\(1\)`, S`\(0\)`, S`\(4\)`, S`\(1\)`], [S`\(2\)`, S`\(1\)`, S`\(5\)`, S`\(2\)`], [S`\(4\)`, S`\(2\)`, S`\(7\)`, S`\(3\)`], [S`\(8\)`, S`\(3\)`, S`\(11\)`, S`\(4\)`]], 2)}`,
        S`<b>Asymptote, domain, range.</b> The parent's asymptote \(x=0\) moves 3 right: \(x=3\). The argument must be positive: \(x-3>0\), so the domain is \(x>3\). Vertical shifts do not limit the outputs, so the range is still all real numbers, \(y\in\mathbb R\).`,
        S`<b>Check.</b> Take \((7,3)\) from the image table: \(\log_2(7-3)+1=\log_24+1=2+1=3\) ✓. Also \((3.5,0)\): \(\log_2(0.5)+1=-1+1=0\), so it is the x-intercept ✓`],
      S`VA \(x=3\); domain \(x>3\); range \(\mathbb R\); points \((3.5,0),(4,1),(5,2),(7,3),(11,4)\)`,
      plane({ view: { xmin: -1, xmax: 12, ymin: -3, ymax: 5 }, vlines: [{ x: 3, color: "red", dash: true, label: "x = 3" }], curves: [{ f: lg(2), a: 0.01, color: "gray", label: "y = log₂ x" }, { f: (x) => lg(2)(x - 3) + 1, a: 3.005, color: "violet", label: "y = log₂(x − 3) + 1" }], points: [{ x: 1, y: 0, label: "(1, 0)", color: "gray" }, { x: 2, y: 1, label: "(2, 1)", color: "gray" }, { x: 3.5, y: 0, label: "(3.5, 0)", color: "violet" }, { x: 4, y: 1, label: "(4, 1)", color: "violet" }, { x: 5, y: 2, label: "(5, 2)", color: "violet" }, { x: 7, y: 3, label: "(7, 3)", color: "violet" }, { x: 11, y: 4, label: "(11, 4)", color: "violet" }], step: st })],
    ["A reflection and a stretch", S`Describe and graph \(y=-2\log x\) with a table of values.`,
      [form(S`To graph it, we put it in the <b>transformation form</b> \(y=a\log\big(k(x-d)\big)+c\), with mapping rule \((x,y)\to\left(\frac xk+d,\ ay+c\right)\).`),
        S`<b>Goal and plan.</b> Identify what \(a=-2\) does, move the key points of \(y=\log x\) (base 10) with the mapping rule, and describe the new shape.`,
        S`<b>Put it in the form.</b> \(y=-2\log\big(1(x-0)\big)+0\), so \(a=-2\), \(k=1\), \(d=0\), \(c=0\). Only \(a\) changes the graph.`,
        S`<b>Why \(a=-2\) is a stretch and a reflection.</b> The logarithm is computed first and then multiplied by \(-2\). Every output is doubled (vertical stretch by a factor of 2) and its sign is changed (reflection in the x-axis). Inputs are untouched, so x-coordinates stay the same.`,
        S`<b>Mapping rule.</b> \((x,\,y)\to(x,\ -2y)\).`,
        S`<b>Tables.</b> Powers of 10 make \(\log x\) easy. ${mt([S`\(x\)`, S`\(y=\log x\)`, S`\(x\)`, S`\(-2y\)`], [[S`\(0.1\)`, S`\(-1\)`, S`\(0.1\)`, S`\(2\)`], [S`\(1\)`, S`\(0\)`, S`\(1\)`, S`\(0\)`], [S`\(10\)`, S`\(1\)`, S`\(10\)`, S`\(-2\)`], [S`\(100\)`, S`\(2\)`, S`\(100\)`, S`\(-4\)`]], 2)}`,
        S`<b>Features.</b> Points on the x-axis do not move under a vertical stretch (\(-2\times0=0\)), so the x-intercept stays \((1,0)\). The asymptote \(x=0\), the domain \(x>0\) and the range \(\mathbb R\) are unchanged. Because each \(y\) changed sign, the graph now <i>decreases</i> from left to right.`,
        S`<b>Check.</b> \(x=100\): \(-2\log100=-2(2)=-4\), matching the table ✓`],
      S`vertical stretch by 2 and reflection in the x-axis; \((0.1,2),(1,0),(10,-2),(100,-4)\); decreasing`,
      plane({ view: { xmin: -1, xmax: 12, ymin: -4, ymax: 4 }, vlines: [va(0)], curves: [{ f: Math.log10, a: 0.01, color: "gray", label: "y = log x" }, { f: (x) => -2 * Math.log10(x), a: 0.01, color: "violet", label: "y = −2 log x" }], points: [{ x: 10, y: 1, label: "(10, 1)", color: "gray" }, { x: 1, y: 0, label: "(1, 0)", color: "amber" }, { x: 10, y: -2, label: "(10, −2)", color: "violet" }, { x: 0.1, y: 2, label: "(0.1, 2)", color: "violet" }], step: st })],
    ["Factor before reading d", S`State the transformations, asymptote and domain of \(y=\log_2(4x-8)\), and graph it from a table.`,
      [form(S`To read the transformations, we put it in the <b>transformation form</b> \(y=a\log_2\big(k(x-d)\big)+c\). The argument must be factored first, so that \(k\) multiplies \((x-d)\).`),
        S`<b>Goal and plan.</b> The argument \(4x-8\) hides both a compression and a shift. Factor first, then read \(k\) and \(d\), map a table, and check.`,
        S`<b>Put it in the form (factor).</b> \(4x-8=4(x-2)\), so \(y=\log_2\big(4(x-2)\big)\): \(a=1\), \(k=4\), \(d=2\), \(c=0\). Reading \(d=8\) from \(4x-8\) would be wrong, because \(d\) is only visible inside \((x-d)\).`,
        S`<b>Why the x-coordinates are divided by 4, then increased by 2.</b> A parent point has input \(x_0\). The new function gives the same output when \(4(x-2)=x_0\), that is \(x=\frac{x_0}4+2\). So the mapping rule is \((x,\,y)\to\left(\frac x4+2,\ y\right)\): a horizontal compression by a factor of \(\frac14\), then a shift 2 right.`,
        S`<b>Tables.</b> ${mt([S`\(x\)`, S`\(y=\log_2x\)`, S`\(\frac x4+2\)`, S`\(y\)`], [[S`\(1\)`, S`\(0\)`, S`\(2.25\)`, S`\(0\)`], [S`\(2\)`, S`\(1\)`, S`\(2.5\)`, S`\(1\)`], [S`\(4\)`, S`\(2\)`, S`\(3\)`, S`\(2\)`], [S`\(8\)`, S`\(3\)`, S`\(4\)`, S`\(3\)`], [S`\(16\)`, S`\(4\)`, S`\(6\)`, S`\(4\)`]], 2)}`,
        S`<b>Asymptote and domain.</b> The parent's asymptote \(x=0\) maps to \(\frac04+2=2\): \(x=2\). The argument must be positive: \(4(x-2)>0\), so \(x>2\). Range: all real numbers.`,
        S`<b>Check.</b> \(x=4\): \(\log_2(16-8)=\log_28=3\), as in the table ✓. \(x=2.25\): \(\log_2(9-8)=\log_21=0\), the x-intercept ✓`],
      S`compression by \(\frac14\), right 2; VA \(x=2\); domain \(x>2\); points \((2.25,0),(3,2),(4,3),(6,4)\)`,
      plane({ view: { xmin: -1, xmax: 17, ymin: -2, ymax: 5 }, vlines: [{ x: 2, color: "red", dash: true, label: "x = 2" }], curves: [{ f: lg(2), a: 0.01, color: "gray", label: "y = log₂ x" }, { f: (x) => lg(2)(4 * x - 8), a: 2.002, color: "violet", label: "y = log₂(4x − 8)" }], points: [{ x: 16, y: 4, label: "(16, 4)", color: "gray" }, { x: 2.25, y: 0, label: "(2.25, 0)", color: "violet" }, { x: 3, y: 2, label: "(3, 2)", color: "violet" }, { x: 6, y: 4, label: "(6, 4)", color: "violet" }], step: st })],
    ["An equation from a graph", S`A graph of the form \(y=\log_2(x-d)+c\) has asymptote \(x=-1\) and passes through \((0,-3)\) and \((3,-1)\). Find its equation.`,
      [form(S`To find the equation, we use the <b>form</b> \(y=\log_2(x-d)+c\): the asymptote fixes \(d\) (argument \(=0\)), and substituting one point fixes \(c\).`),
        S`<b>Goal and plan.</b> Two unknowns, \(d\) and \(c\). The asymptote gives \(d\) directly; one point then gives \(c\); the second point is the check.`,
        S`<b>Asymptote gives \(d\).</b> The asymptote of \(y=\log_2(x-d)+c\) is where the argument is 0: \(x-d=0\), so \(x=d\). The graph shows \(x=-1\), so \(d=-1\) and the equation is \(y=\log_2(x+1)+c\).`,
        S`<b>A point gives \(c\).</b> Choose \((0,-3)\) because it makes the logarithm easy: \(-3=\log_2(0+1)+c=\log_21+c=0+c\), so \(c=-3\).`,
        S`<b>Table to confirm the shape.</b> The equation is \(y=\log_2(x+1)-3\). ${mt([S`\(x\)`, S`\(x+1\)`, S`\(\log_2(x+1)\)`, S`\(y\)`], [[S`\(0\)`, S`\(1\)`, S`\(0\)`, S`\(-3\)`], [S`\(1\)`, S`\(2\)`, S`\(1\)`, S`\(-2\)`], [S`\(3\)`, S`\(4\)`, S`\(2\)`, S`\(-1\)`], [S`\(7\)`, S`\(8\)`, S`\(3\)`, S`\(0\)`]])}`,
        S`<b>Check with the other point.</b> The table row \(x=3\) gives \(y=-1\), which is the given point \((3,-1)\) ✓. The table also shows the x-intercept \((7,0)\).`],
      S`\(y=\log_2(x+1)-3\)`,
      plane({ view: { xmin: -3, xmax: 9, ymin: -6, ymax: 2 }, vlines: [{ x: -1, color: "red", dash: true, label: "x = −1" }], curves: [{ f: (x) => lg(2)(x + 1) - 3, a: -0.995, color: "violet", label: "y = log₂(x + 1) − 3" }], points: [{ x: 0, y: -3, label: "(0, −3)", color: "blue" }, { x: 1, y: -2, label: "(1, −2)", color: "violet" }, { x: 3, y: -1, label: "(3, −1)", color: "blue" }, { x: 7, y: 0, label: "(7, 0)", color: "violet" }], step: st })],
  ]),

  practice([
    q("asymptote", S`What is the vertical asymptote of \(y=\log(x+5)-2\)? Enter \(c\) in \(x=c\).`, num(-5), "The asymptote moves with d.", [S`\(x+5=x-(-5)\): \(d=-5\).`], S`\(-5\)`),
    q("domain", S`What is the domain of \(y=\log_3(2x-6)\)?`, choice(["x > 3", "x > 6", "x > 0", "x < 3"], 0), "The argument must be positive.", [S`\(2x-6>0\Rightarrow x>3\).`], "x > 3"),
    q("image point", S`The point \((8,3)\) is on \(y=\log_2x\). Find the y-coordinate of its image on \(y=3\log_2x-4\).`, num(5), "y → 3y − 4.", [S`\(3(3)-4=5\).`], S`\(5\)`),
    q("x-intercept", S`Find the x-intercept of \(y=\log_2(x-1)\).`, num(2), "log₂ of what is 0?", [S`\(x-1=1\Rightarrow x=2\).`], S`\(2\)`),
    q("find c", S`\(y=\log x+c\) passes through \((100,5)\). Find \(c\).`, num(3), "log 100 = 2.", [S`\(5=2+c\Rightarrow c=3\).`], S`\(3\)`),
  ]),

  ...hard([
    ["A reflection in the y-axis", S`For \(y=3\log_2(4-x)+1\): (a) write it in the form \(a\log_2\big(k(x-d)\big)+c\); (b) state the domain and asymptote; (c) find the image of \((2,1)\) and the x-intercept.`,
      [form(S`To analyse it, we put it in the <b>transformation form</b> \(y=a\log_2\big(k(x-d)\big)+c\), with mapping rule \((x,y)\to\left(\frac xk+d,\ ay+c\right)\). For the x-intercept we use the form \(\log_2A=c\iff A=2^c\).`),
        S`<b>(a) Put it in the form.</b> Factor \(-1\) out of the argument: \(4-x=-(x-4)\), so \(y=3\log_2\big(-1(x-4)\big)+1\): \(a=3,\ k=-1,\ d=4,\ c=1\).`,
        S`<b>(b)</b> \(-(x-4)>0\Rightarrow x<4\); asymptote \(x=4\). The graph lies to the left of it.`,
        S`<b>(c)</b> mapping \((x,y)\to\left(\frac x{-1}+4,\ 3y+1\right)\): \((2,1)\to(2,4)\).`,
        S`<b>x-intercept:</b> \(3\log_2(4-x)+1=0\Rightarrow\log_2(4-x)=-\frac13\Rightarrow4-x=2^{-1/3}\approx0.794\Rightarrow x\approx3.206\).`,
        S`<b>Check (c):</b> \(x=2\): \(3\log_22+1=4\) ✓`],
      S`domain \(x<4\), VA \(x=4\); \((2,4)\); x-intercept \(\approx3.21\)`,
      plane({ view: { xmin: -6, xmax: 6, ymin: -6, ymax: 8 }, vlines: [va(4)], curves: [{ f: (x) => 3 * lg(2)(4 - x) + 1, b: 3.995, color: "violet" }], points: [{ x: 2, y: 4, label: "(2, 4)", color: "blue" }], step: st })],
    ["Find a and c from two points", S`\(y=a\log x+c\) passes through \((1,5)\) and \((100,9)\). Find \(a\) and \(c\), then find \(y\) at \(x=1000\).`,
      [form(S`To find \(a\) and \(c\), we put each point into the <b>form</b> \(y=a\log x+c\). Choosing a point where \(\log x\) is easy (\(\log1=0\), \(\log100=2\)) makes each equation simple.`),
        S`<b>Point \((1,5)\):</b> \(\log1=0\), so \(5=a(0)+c\) and \(c=5\).`,
        S`<b>Point \((100,9)\):</b> \(9=a\log100+5=2a+5\), so \(a=2\).`,
        S`<b>Equation:</b> \(y=2\log x+5\). At \(x=1000\): \(2(3)+5=11\).`,
        S`<b>Check:</b> each factor of \(10\) in \(x\) adds \(a=2\) to \(y\): \(5\to7\to9\to11\) ✓`],
      S`\(a=2\), \(c=5\); \(y=11\)`],
  ], [
    q("hard", S`Find the x-intercept of \(y=2\log_3(x+4)-4\).`, num(5), "Set y = 0.", [S`\(\log_3(x+4)=2\Rightarrow x+4=9\).`], S`\(5\)`),
    q("hard", S`For \(y=-\log_2(8-2x)\), the asymptote is \(x=c\). Find \(c\).`, num(4), "8 − 2x = −2(x − 4).", [S`\(d=4\).`], S`\(4\)`),
    q("hard", S`The point \((4,2)\) on \(y=\log_2x\) maps to which x-coordinate on \(y=\log_2(2(x+1))\)?`, num(1), "x → x/k + d.", [S`\(\frac42-1=1\).`], S`\(1\)`),
  ]),

  wrapUp({
    qas: [
      ["Where is the asymptote of y = a log_b(k(x − d)) + c?", "At x = d; only the horizontal shift moves it."],
      ["Why must I factor k first?", "d is read from (x − d); log(2x − 6) = log(2(x − 3)) has d = 3."],
      ["How do I find the domain?", "Set the argument greater than 0 and solve."],
      ["What does a negative a do?", "Reflects the graph in the x-axis: it decreases instead of increasing."],
      ["Which points should I map?", "(1/b, −1), (1, 0), (b, 1) and one more, like (b², 2)."],
    ],
    summary: [
      "y = log_b x: domain x > 0, range ℝ, VA x = 0, through (1, 0) and (b, 1).",
      "y = a log_b(k(x − d)) + c: stretch a, compress 1/k, shift d and c.",
      "Mapping: (x, y) → (x/k + d, ay + c); VA x = d.",
      "Find equations from the asymptote first, then points.",
    ],
    next: "6.4 proves the power law of logarithms and uses it with any base.",
  }),
];
