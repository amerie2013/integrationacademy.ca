// MHF4U 7.3 — Product and Quotient Laws of Logarithms (NEW): proofs from the exponent laws, evaluating,
// expanding and condensing, and using known logarithms to find others.
import { intro, section, keyIdea, widget, examples, practice, wrapUp, watchOut, table, q, num, choice, hard, plane, form } from "./lib.mjs";
import { mt } from "../mhf4u-ch6/extab.mjs";

export const TITLE = "7.3 Product and Quotient Laws of Logarithms";
export const ID = "6d4f0007-0001-4001-8001-000000000703";

const S = String.raw;
const L = Math.log10;
export const blocks = () => [
  intro({
    icon: "✖️",
    title: "Product and Quotient Laws of Logarithms",
    overview: S`Multiplying powers adds exponents, and dividing subtracts them. Since a logarithm <i>is</i> an exponent, the same is true for logarithms: \(\log_b(xy)=\log_bx+\log_by\) and \(\log_b\frac xy=\log_bx-\log_by\). Together with the power law from 6.4, these laws let us split a complicated logarithm into simple pieces (expand) or combine several logarithms into one (condense). Condensing is the key step for solving logarithmic equations in 7.4.`,
    goals: [
      "prove the product and quotient laws from the exponent laws;",
      "evaluate sums and differences of logarithms exactly;",
      "expand a logarithm of a product, quotient or power;",
      "condense several logarithms into a single logarithm;",
      "use known values such as \\(\\log2\\) and \\(\\log3\\) to find other logarithms.",
    ],
    curriculum: "A1.4 (make connections between the laws of exponents and the laws of logarithms, verify the laws, and use them to simplify and evaluate), A3.1 (recognize equivalent algebraic expressions involving logarithms)",
    prior: [
      [S`Simplify \(5^3\cdot5^4\) and \(\dfrac{5^7}{5^2}\).`, S`\(5^7\) and \(5^5\).`],
      [S`Evaluate \(\log_2 64\).`, S`\(6\).`],
      [S`Use the power law: \(\log x^4=\ ?\)`, S`\(4\log x\).`],
    ],
    words: [
      ["Product law", "\\(\\log_b(xy)=\\log_bx+\\log_by\\)", "\\(\\log_26+\\log_2\\tfrac{4}{3}=\\log_28=3\\)"],
      ["Quotient law", "\\(\\log_b\\dfrac xy=\\log_bx-\\log_by\\)", "\\(\\log 500-\\log5=\\log100=2\\)"],
      ["Expand", "write one logarithm as a sum/difference of simpler ones", "\\(\\log(x^2y)=2\\log x+\\log y\\)"],
      ["Condense", "write several logarithms as one", "\\(\\log a-\\log b=\\log\\frac ab\\)"],
    ],
  }),

  section("📌 Where the laws come from", S`
  <p>Let \(\log_bx=m\) and \(\log_by=n\), so \(x=b^m\) and \(y=b^n\).</p>
  <ul>
    <li><b>Product:</b> \(xy=b^m\cdot b^n=b^{m+n}\), so \(\log_b(xy)=m+n=\log_bx+\log_by\).</li>
    <li><b>Quotient:</b> \(\dfrac xy=\dfrac{b^m}{b^n}=b^{m-n}\), so \(\log_b\dfrac xy=m-n=\log_bx-\log_by\).</li>
  </ul>
  ${table(["Exponent law", "Logarithm law (x, y > 0)"], [
    ["\\(b^m\\cdot b^n=b^{m+n}\\)", "\\(\\log_b(xy)=\\log_bx+\\log_by\\)"],
    ["\\(\\dfrac{b^m}{b^n}=b^{m-n}\\)", "\\(\\log_b\\dfrac xy=\\log_bx-\\log_by\\)"],
    ["\\((b^m)^n=b^{mn}\\)", "\\(\\log_b(x^n)=n\\log_bx\\)"],
  ])}
  ${keyIdea(S`Logarithms turn multiplication into addition, division into subtraction, and powers into multiplication. All three laws need the same base on every logarithm, and positive arguments.`)}`),

  widget("ibLogLaws", { init: [0, 8, 4] }),

  section("📌 Seeing the product law on a graph", S`
  <p>By the product law, \(\log(10x)=\log10+\log x=1+\log x\). So the graph of \(y=\log(10x)\) is the graph of \(y=\log x\) moved <b>up 1</b>: a horizontal compression by a factor of 10 is the same as a vertical shift.</p>
  ${plane({ view: { xmin: -0.5, xmax: 10.5, ymin: -2, ymax: 2.5 }, curves: [{ f: (x) => L(x), a: 0.01, color: "gray", label: "y = log x" }, { f: (x) => L(10 * x), a: 0.001, color: "violet", label: "y = log(10x) = 1 + log x" }], points: [{ x: 1, y: 0, label: "(1, 0)", color: "blue" }, { x: 1, y: 1, label: "(1, 1)", color: "amber" }, { x: 0.1, y: 0, color: "amber" }], step: { x: 1, y: 0.5 } }, "y = log(10x) (violet) is y = log x (gray) shifted up 1.")}
  ${watchOut([
    "log(x + y) is NOT log x + log y. The product law is about log(xy).",
    "log x · log y is NOT log(xy); and log x ÷ log y is NOT log(x/y) (that is a change of base).",
    "In log(x/y) the order matters: log x − log y, not log y − log x.",
    "Apply the power law to the right factor only: log(3x²) = log 3 + 2 log x, not 2 log(3x).",
    "Condense only logarithms with the same base.",
  ])}`),

  examples([
    ["Evaluate a sum", S`Evaluate \(\log_6 9+\log_6 4\) exactly.`,
      [form(S`To evaluate it, we put it in the <b>single-log form</b> \(\log_b(xy)\) using the product law \(\log_bx+\log_by=\log_b(xy)\). A single log of a power of the base is easy: \(\log_b\left(b^k\right)=k\).`),
        S`<b>Why combine.</b> Neither logarithm is a whole number, so evaluating them separately would only give decimals. The product law combines them: \(\log_bx+\log_by=\log_b(xy)\), provided the bases match.`,
        S`<b>Check the conditions.</b> Both logarithms have base \(6\), and both arguments are positive, so the law applies.`,
        S`<b>Combine.</b> \(\log_69+\log_64=\log_6(9\times4)=\log_636\).`,
        S`<b>Evaluate.</b> \(\log_636\) asks: \(6\) to what power gives \(36\)? Since \(6^2=36\), the value is \(2\).`,
        S`<b>Table.</b> Multiplying the inputs adds the outputs. That is the product law read off the graph of \(y=\log_6x\). ${mt([S`\(x\)`, S`\(\log_6x\)`, "how it was found"], [[S`\(4\)`, S`\(\approx0.7737\)`, S`\(\frac{\log4}{\log6}\)`], [S`\(9\)`, S`\(\approx1.2263\)`, S`\(\frac{\log9}{\log6}\)`], [S`\(4\times9=36\)`, S`\(0.7737+1.2263=2\)`, S`\(6^2=36\)`]])}`,
        S`<b>Check with change of base.</b> \(\log_69\approx1.2263\) and \(\log_64\approx0.7737\), and \(1.2263+0.7737=2.0000\) ✓. On the graph, the heights at \(x=9\) and \(x=4\) add to the height at \(x=36\) ✓`],
      S`\(2\)`,
      plane({ view: { xmin: -1, xmax: 40, ymin: -1, ymax: 3 }, curves: [{ f: (x) => Math.log(x) / Math.log(6), a: 0.1, color: "violet", label: "y = log₆ x" }], points: [{ x: 4, y: 0.7737, label: "(4, 0.77)", color: "blue" }, { x: 9, y: 1.2263, label: "(9, 1.23)", color: "blue" }, { x: 36, y: 2, label: "(36, 2)", color: "amber" }], step: { x: 4, y: 0.5 } })],
    ["Evaluate a difference", S`Evaluate \(\log_2 48-\log_2 3\) and \(\log 0.5+\log 200\).`,
      [form(S`To evaluate each one, we put it in the <b>single-log form</b>: \(\log_bx-\log_by=\log_b\frac xy\) and \(\log_bx+\log_by=\log_b(xy)\). Then \(\log_b\left(b^k\right)=k\) gives the value.`),
        S`<b>Rule for a difference.</b> Subtracting logarithms with the same base divides the arguments: \(\log_bx-\log_by=\log_b\frac xy\).`,
        S`<b>First expression.</b> \(\log_248-\log_23=\log_2\dfrac{48}{3}=\log_216\). Since \(2^4=16\), the value is \(4\).`,
        S`<b>Rule for a sum.</b> Adding logarithms with the same base multiplies the arguments.`,
        S`<b>Second expression.</b> \(\log0.5+\log200=\log(0.5\times200)=\log100\). Since \(10^2=100\), the value is \(2\).`,
        S`<b>Table.</b> Each row shows the law used, the single logarithm it produces, and the power that evaluates it. ${mt(["expression", "law", "single log", "value"], [[S`\(\log_248-\log_23\)`, "quotient: divide", S`\(\log_216\)`, S`\(4\) since \(2^4=16\)`], [S`\(\log0.5+\log200\)`, "product: multiply", S`\(\log100\)`, S`\(2\) since \(10^2=100\)`]])}`,
        S`<b>Check the first.</b> \(\log_248\approx5.585\) and \(\log_23\approx1.585\), and the difference is \(4.000\) ✓`,
        S`<b>Check the second.</b> \(\log0.5\approx-0.3010\) is negative because \(0.5<1\), and \(\log200\approx2.3010\). The sum is \(2\) ✓`],
      S`\(4\) and \(2\)`,
      plane({ view: { xmin: -2, xmax: 52, ymin: -1, ymax: 7 }, curves: [{ f: (x) => Math.log2(x), a: 0.2, color: "violet", label: "y = log₂ x" }], points: [{ x: 3, y: Math.log2(3), label: "(3, 1.58)", color: "blue" }, { x: 16, y: 4, label: "(16, 4)", color: "amber" }, { x: 48, y: Math.log2(48), label: "(48, 5.58)", color: "blue" }], step: { x: 4, y: 1 } })],
    ["Expand", S`Expand \(\log_3\dfrac{9x^2}{\sqrt y}\) as far as possible (\(x,y>0\)).`,
      [form(S`To expand, we put it in the <b>expanded form</b>: a sum and difference of logs of single factors, using \(\log_b\dfrac{MN}{P}=\log_bM+\log_bN-\log_bP\) and \(\log_bM^k=k\log_bM\).`),
        S`<b>Plan.</b> Work from the outside in. The last operation in the argument is the division, so use the quotient law first, then the product law, then the power law.`,
        S`<b>Quotient law.</b> \(\log_3\dfrac{9x^2}{\sqrt y}=\log_3(9x^2)-\log_3\sqrt y\).`,
        S`<b>Product law on the numerator.</b> \(\log_3(9x^2)=\log_39+\log_3x^2\).`,
        S`<b>Write the root as a power.</b> \(\sqrt y=y^{1/2}\), so the expression is \(\log_39+\log_3x^2-\log_3y^{1/2}\).`,
        S`<b>Power law and evaluate.</b> \(\log_39=2\), \(\log_3x^2=2\log_3x\), and \(\log_3y^{1/2}=\tfrac12\log_3y\). The result is \(2+2\log_3x-\tfrac12\log_3y\).`,
        S`<b>Table of the steps.</b> ${mt(["step", "law used", "result"], [["1", "quotient (outermost operation)", S`\(\log_3(9x^2)-\log_3\sqrt y\)`], ["2", "product", S`\(\log_39+\log_3x^2-\log_3\sqrt y\)`], ["3", "root → power, then power law", S`\(\log_39+2\log_3x-\tfrac12\log_3y\)`], ["4", S`evaluate \(\log_39\)`, S`\(2+2\log_3x-\tfrac12\log_3y\)`]])}`,
        S`<b>Check with \(x=3\), \(y=9\).</b> Original: \(\log_3\dfrac{9\cdot9}{3}=\log_327=3\). Expanded: \(2+2(1)-\tfrac12(2)=3\) ✓. The graph fixes \(y=9\): both forms become \(1+2\log_3x\) and pass through \((3,\,3)\).`],
      S`\(2+2\log_3x-\tfrac12\log_3y\)`,
      plane({ view: { xmin: -0.5, xmax: 10, ymin: -3, ymax: 6 }, curves: [{ f: (x) => 1 + 2 * Math.log(x) / Math.log(3), a: 0.1, color: "violet", label: "y = 1 + 2 log₃ x" }], points: [{ x: 3, y: 3, label: "(3, 3)", color: "amber" }, { x: 1, y: 1, label: "(1, 1)", color: "blue" }], step: { x: 1, y: 1 } }, "With y = 9 fixed, the expression is 1 + 2 log₃ x.")],
    ["Condense", S`Write \(2\log a+3\log b-\tfrac12\log c\) as a single logarithm.`,
      [form(S`To condense, we put it in the <b>single-log form</b> \(\log\dfrac{(\text{added terms})}{(\text{subtracted terms})}\). Each coefficient must first become a power: \(k\log M=\log M^k\).`),
        S`<b>Plan.</b> The product and quotient laws need coefficients of \(1\). So first move each coefficient up into an exponent, using the power law backwards.`,
        S`<b>Power law.</b> \(2\log a=\log a^2\), \(3\log b=\log b^3\), and \(\tfrac12\log c=\log c^{1/2}=\log\sqrt c\). The expression is \(\log a^2+\log b^3-\log\sqrt c\).`,
        S`<b>Product law for the sum.</b> \(\log a^2+\log b^3=\log(a^2b^3)\).`,
        S`<b>Quotient law for the difference.</b> \(\log(a^2b^3)-\log\sqrt c=\log\dfrac{a^2b^3}{\sqrt c}\). A term being subtracted ends up in the denominator.`,
        S`<b>Table: where each term goes.</b> Added terms go to the numerator; the subtracted term goes to the denominator. ${mt(["term", "power law backwards", "position"], [[S`\(2\log a\)`, S`\(\log a^2\)`, "numerator (added)"], [S`\(3\log b\)`, S`\(\log b^3\)`, "numerator (added)"], [S`\(-\tfrac12\log c\)`, S`\(-\log\sqrt c\)`, "denominator (subtracted)"]])}`,
        S`<b>Check with \(a=2\), \(b=1\), \(c=4\).</b> Original: \(2\log2+3\log1-\tfrac12\log4=2\log2+0-\log2=\log2\). Condensed: \(\log\dfrac{4\cdot1}{2}=\log2\) ✓`,
        S`<b>On the graph.</b> With \(b=1\) and \(c=4\) fixed, both forms equal \(2\log a-\log2\), which passes through \((2,\,0.30)\) ✓`],
      S`\(\log\dfrac{a^2b^3}{\sqrt c}\)`,
      plane({ view: { xmin: -0.5, xmax: 10, ymin: -2, ymax: 2 }, curves: [{ f: (a) => 2 * L(a) - L(2), a: 0.1, color: "violet", label: "y = 2 log a − log 2" }], points: [{ x: 2, y: L(2), label: "(2, 0.30)", color: "amber" }, { x: Math.SQRT2, y: 0, label: "(1.41, 0)", color: "blue" }], step: { x: 1, y: 0.5 } }, "With b = 1 and c = 4 fixed, as a function of a.")],
    ["Build logarithms from known values", S`Given \(\log2\approx0.3010\) and \(\log3\approx0.4771\), find \(\log18\), \(\log1.5\) and \(\log0.6\) without the log key.`,
      [form(S`To use the known values, we put each number in the <b>form</b> \(2^p\cdot3^q\cdot10^r\). Then \(\log\left(2^p3^q10^r\right)=p\log2+q\log3+r\), which needs only the two given logs.`),
        S`<b>Plan.</b> The laws turn multiplication into addition. So write each number using only the factors \(2\), \(3\) and \(10\), whose logarithms are known (\(\log10=1\)).`,
        S`<b>Put each number in the form.</b> \(18=2\times3^2\), \(\ 1.5=\dfrac32\), and \(0.6=\dfrac{6}{10}=\dfrac{2\times3}{10}\).`,
        S`<b>\(\log18\).</b> Product and power laws: \(\log2+2\log3\approx0.3010+0.9542=1.2552\).`,
        S`<b>\(\log1.5\).</b> Quotient law: \(\log3-\log2\approx0.4771-0.3010=0.1761\).`,
        S`<b>\(\log0.6\).</b> Both laws: \(\log2+\log3-\log10\approx0.3010+0.4771-1=-0.2219\).`,
        S`<b>Table.</b> ${mt(["number", "written with 2, 3, 10", "logarithm", "value"], [[S`\(18\)`, S`\(2\times3^2\)`, S`\(\log2+2\log3\)`, S`\(1.2552\)`], [S`\(1.5\)`, S`\(\frac32\)`, S`\(\log3-\log2\)`, S`\(0.1761\)`], [S`\(0.6\)`, S`\(\frac{2\times3}{10}\)`, S`\(\log2+\log3-1\)`, S`\(-0.2219\)`]])}`,
        S`<b>Check.</b> A calculator gives \(1.2553\), \(0.1761\) and \(-0.2218\) ✓; the small differences come from rounding the given values. Since \(0.6<1\), its logarithm must be negative, and the graph shows that point below the \(x\)-axis ✓`],
      S`\(\approx1.2552,\ 0.1761,\ -0.2219\)`,
      plane({ view: { xmin: -0.5, xmax: 20, ymin: -0.5, ymax: 1.5 }, curves: [{ f: (x) => L(x), a: 0.3, color: "violet", label: "y = log x" }], points: [{ x: 18, y: 1.2552, label: "(18, 1.26)", color: "amber" }, { x: 1.5, y: 0.1761, label: "(1.5, 0.18)", color: "blue" }, { x: 0.6, y: -0.2219, label: "(0.6, −0.22)", color: "red" }], step: { x: 2, y: 0.25 } })],
  ]),

  practice([
    q("product", S`Evaluate \(\log_4 8+\log_4 32\).`, num(4), "8 × 32 = 256.", [S`\(\log_4256=4\).`], S`\(4\)`),
    q("quotient", S`Evaluate \(\log_3 54-\log_3 2\).`, num(3), "54 ÷ 2 = 27.", [S`\(\log_327=3\).`], S`\(3\)`),
    q("condense", S`Which is equal to \(\log x+\log y-\log z\)?`, choice(["log(xy/z)", "log(x + y − z)", "log x · log y / log z", "log(xy) / log z"], 0), "Sums multiply, differences divide.", [S`\(\log(xy)-\log z=\log\frac{xy}z\).`], S`\(\log\frac{xy}{z}\)`),
    q("expand", S`\(\log_2(8x^3)=a+b\log_2x\). Enter \(a+b\).`, num(6), "Product law, then power law.", [S`\(\log_28+\log_2x^3=3+3\log_2x\), so \(a+b=6\).`], S`\(6\)`),
    q("known values", S`Given \(\log2\approx0.3010\) and \(\log3\approx0.4771\), estimate \(\log12\).`, num(1.0791, 0.0015), "12 = 2² × 3.", [S`\(2(0.3010)+0.4771=1.0791\).`], S`\(1.0791\)`),
  ]),

  ...hard([
    ["Simplify with a factored argument", S`Simplify \(\log_2(x^2-9)-\log_2(x+3)\), state where it is defined, and evaluate it at \(x=11\).`,
      [form(S`To simplify, we put it in the <b>single-log form</b> \(\log_2\dfrac MN\) with the quotient law \(\log_2M-\log_2N=\log_2\dfrac MN\), then simplify the rational expression inside.`),
        S`<b>Put it in the form (quotient law).</b> \(\log_2(x^2-9)-\log_2(x+3)=\log_2\dfrac{x^2-9}{x+3}\).`,
        S`<b>Simplify the argument.</b> \(x^2-9\) is a difference of squares: \(x^2-9=(x-3)(x+3)\). Cancel the common factor: \(\dfrac{(x-3)(x+3)}{x+3}=x-3\), so the expression is \(\log_2(x-3)\).`,
        S`<b>Domain:</b> the original needs \(x^2-9>0\) and \(x+3>0\), so \(x>3\) (the same as \(x-3>0\)).`,
        S`<b>Evaluate:</b> \(\log_2(11-3)=\log_28=3\).`,
        S`<b>Check:</b> \(\log_2112-\log_214=\log_2\dfrac{112}{14}=\log_28=3\) ✓`],
      S`\(\log_2(x-3)\) for \(x>3\); value \(3\)`],
    ["Write in terms of given letters", S`If \(\log_b2=p\) and \(\log_b5=q\), write \(\log_b\dfrac{40}{b^2}\) in terms of \(p\) and \(q\).`,
      [form(S`To write it with \(p\) and \(q\), we put every number in the <b>form</b> \(2^m\cdot5^n\cdot b^k\), because \(\log_b\left(2^m5^nb^k\right)=m\log_b2+n\log_b5+k=mp+nq+k\).`),
        S`<b>Quotient law:</b> \(\log_b\dfrac{40}{b^2}=\log_b40-\log_bb^2\).`,
        S`<b>Put 40 in the form:</b> \(40=2^3\times5\), so by the product and power laws \(\log_b40=3\log_b2+\log_b5=3p+q\).`,
        S`<b>Power law:</b> \(\log_bb^2=2\log_bb=2\).`,
        S`<b>Combine:</b> \(3p+q-2\).`,
        S`<b>Check with \(b=10\):</b> \(\log0.4\approx-0.3979\) and \(3(0.30103)+0.69897-2\approx-0.3979\) ✓`],
      S`\(3p+q-2\)`],
  ], [
    q("hard", S`Evaluate \(\log_6 4+2\log_6 3\).`, num(2), "Power law, then product law.", [S`\(\log_64+\log_69=\log_636=2\).`], S`\(2\)`),
    q("hard", S`Simplify \(\log_5(x^2-4)-\log_5(x-2)\) and evaluate it at \(x=23\).`, num(2), "Factor x² − 4.", [S`\(\log_5(x+2)\); at \(x=23\): \(\log_525=2\).`], S`\(2\)`),
    q("hard", S`If \(\log_b2=0.4\) and \(\log_b3=0.6\), find \(\log_b4.5\).`, num(0.8, 0.0001), "4.5 = 9/2 = 3²/2.", [S`\(2(0.6)-0.4=0.8\).`], S`\(0.8\)`),
  ]),

  wrapUp({
    qas: [
      ["Why is log(xy) = log x + log y?", "Because multiplying powers of b adds their exponents, and logarithms are exponents."],
      ["Is log(x + y) = log x + log y?", "No. There is no law for the log of a sum."],
      ["In what order do I condense?", "Power law first (coefficients up into exponents), then product and quotient laws."],
      ["How do I find log 18 from log 2 and log 3?", "18 = 2 × 3², so log 18 = log 2 + 2 log 3."],
      ["Why is log(10x) the graph of log x shifted up 1?", "log(10x) = log 10 + log x = 1 + log x."],
    ],
    summary: [
      "log_b(xy) = log_b x + log_b y.",
      "log_b(x/y) = log_b x − log_b y.",
      "log_b(xⁿ) = n log_b x.",
      "Same base, positive arguments.",
    ],
    next: "7.4 condenses logarithms to solve equations such as log x + log(x − 3) = 1.",
  }),
];
