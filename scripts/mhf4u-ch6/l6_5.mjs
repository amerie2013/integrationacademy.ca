// MHF4U 6.5 — Logarithmic Scales (NEW): why logarithmic scales are used, pH, decibels and earthquake magnitude,
// converting both ways, and comparing two values by the ratio 10^(difference).
import { intro, section, keyIdea, widget, examples, practice, wrapUp, watchOut, table, q, num, choice, hard, plane, form } from "./lib.mjs";
import { mt } from "./extab.mjs";

export const TITLE = "6.5 Logarithmic Scales";
export const ID = "6d4f0006-0001-4001-8001-000000000605";

const S = String.raw;
const L = Math.log10;
const scale = (pts, xmin, xmax, cap) => plane({ view: { xmin, xmax, ymin: -1, ymax: 1.5 }, points: pts.map(([x, label, color = "blue"]) => ({ x, y: 0, label, color })), step: { x: 1, y: 1 } }, cap);
export const blocks = () => [
  intro({
    icon: "📏",
    title: "Logarithmic Scales",
    overview: S`Some quantities range over many powers of 10: the acidity of liquids, the loudness of sounds, the energy of earthquakes. A logarithmic scale records the <em>exponent</em> instead of the number, so a huge range becomes a short one. The price is that equal steps on the scale mean equal <em>ratios</em>, not equal differences: each step of 1 is a factor of 10.`,
    goals: [
      "explain why a logarithmic scale is useful;",
      "calculate pH, sound level and magnitude from a formula;",
      "convert a scale reading back to the original quantity;",
      "compare two readings using \\(10^{\\text{difference}}\\);",
      "read and interpret a logarithmic scale.",
    ],
    curriculum: "A2.4 (solve problems involving logarithmic scales, e.g. pH, decibels, Richter scale)",
    prior: [
      [S`Evaluate \(\log0.001\).`, S`\(-3\).`],
      [S`Write \(10^{2.5}\) as a decimal.`, S`\(\approx316.2\).`],
      [S`If \(\log x=4.2\), what is \(x\)?`, S`\(x=10^{4.2}\approx15\,849\).`],
    ],
    words: [
      ["Logarithmic scale", "a scale that records the logarithm of a quantity", "pH, dB, magnitude"],
      ["pH", "\\(\\text{pH}=-\\log[\\text{H}^+]\\)", "pure water: 7"],
      ["Decibel", "\\(\\beta=10\\log\\dfrac I{I_0}\\), \\(I_0=10^{-12}\\) W/m²", "a whisper is about 30 dB"],
      ["Magnitude", "\\(M=\\log\\dfrac I{I_0}\\) (earthquake intensity)", "magnitude 6 is 10× magnitude 5"],
    ],
  }),

  section("📌 Why a logarithmic scale?", S`
  <p>Hydrogen-ion concentrations in everyday liquids run from about \(10^{-1}\) to \(10^{-13}\) mol/L. On an ordinary number line nearly all of them would sit on top of each other next to 0. Taking the logarithm turns each power of 10 into one step.</p>
  ${scale([[2.3, "lemon"], [4.3, "tomato"], [7, "water", "green"], [8.3, "baking soda", "violet"], [13, "bleach", "violet"]], -0.5, 14.5, "The pH scale: each step to the left is 10 times more acidic.")}
  ${keyIdea(S`On a logarithmic scale, readings that differ by \(d\) correspond to quantities whose <strong>ratio</strong> is \(10^{d}\) (or \(10^{d/10}\) for decibels). Equal steps mean equal factors.`)}`),

  section("📌 Three common scales", S`
  ${table(["Scale", "Formula", "Inverse", "A difference of 1 means"], [
    ["pH", "\\(\\text{pH}=-\\log[\\text{H}^+]\\)", "\\([\\text{H}^+]=10^{-\\text{pH}}\\)", "10 times the acidity"],
    ["sound level", "\\(\\beta=10\\log\\dfrac I{I_0}\\)", "\\(I=I_0\\cdot10^{\\beta/10}\\)", "10 dB = 10 times the intensity"],
    ["magnitude", "\\(M=\\log\\dfrac I{I_0}\\)", "\\(I=I_0\\cdot10^{M}\\)", "10 times the intensity"],
  ])}
  ${plane({ view: { xmin: -0.5, xmax: 10.5, ymin: -0.5, ymax: 10.5 }, curves: [{ f: (x) => L(x) * 10, a: 0.01, color: "violet" }], points: [{ x: 1, y: 0, label: "(1, 0)" }, { x: 10, y: 10, label: "(10, 10)" }], step: { x: 1, y: 1 } }, "Decibels against intensity ratio: multiplying the intensity by 10 adds only 10 dB.")}
  ${watchOut([
    "A pH that is 2 lower is 10² = 100 times more acidic, not 2 times.",
    "pH has a minus sign: a larger concentration gives a smaller pH.",
    "For decibels, divide the difference by 10 before using it as an exponent.",
    "Doubling the intensity adds 10 log 2 ≈ 3 dB, not double the decibels.",
    "Keep the units of I and I₀ the same before dividing.",
  ])}`),

  widget("ibLogGraph", { init: [10, 0, 0] }),

  examples([
    ["pH from a concentration", S`Vinegar has \([\text{H}^+]=3.2\times10^{-4}\) mol/L. Find its pH and decide whether it is acidic.`,
      [form(S`To find the pH, we use the <b>formula form</b> \(\text{pH}=-\log[\text{H}^+]\): define the value, then substitute it into the whole formula at once.`),
        S`<b>Goal and plan.</b> pH compresses tiny concentrations into small, friendly numbers. Substitute into the formula, and use powers of 10 to predict the answer first.`,
        S`<b>Formula.</b> \(\text{pH}=-\log[\text{H}^+]\). Below 7 is acidic, 7 is neutral, above 7 is basic.`,
        S`<b>Predict with a table.</b> ${mt([S`\([\text{H}^+]\) (mol/L)`, S`\(\log[\text{H}^+]\)`, "pH"], [[S`\(10^{-3}\)`, S`\(-3\)`, S`\(3\)`], [S`\(3.2\times10^{-4}\)`, S`\(\approx-3.495\)`, S`\(\approx3.49\)`], [S`\(10^{-4}\)`, S`\(-4\)`, S`\(4\)`], [S`\(10^{-7}\)`, S`\(-7\)`, S`\(7\) (neutral)`]])} The concentration lies between \(10^{-4}\) and \(10^{-3}\), so the pH must lie between 3 and 4.`,
        S`<b>Substitute.</b> \(\text{pH}=-\log\left(3.2\times10^{-4}\right)\approx-(-3.495)\approx3.49\).`,
        S`<b>Interpret.</b> 3.49 is less than 7, so vinegar is acidic.`,
        S`<b>Check.</b> \(10^{-3.49}\approx3.2\times10^{-4}\) ✓`],
      S`pH \(\approx3.49\), acidic`,
      plane({ view: { xmin: -1, xmax: 14.5, ymin: -1, ymax: 1.5 }, points: [{ x: 3.49, y: 0, label: "vinegar 3.49", color: "amber" }, { x: 7, y: 0, label: "neutral 7", color: "green" }], lines: [{ m: 0, b: 0, color: "gray", label: "pH scale" }], step: { x: 1, y: 1 }, xlabel: "pH" })],
    ["Concentration from a pH", S`Orange juice has pH \(3.7\). Find \([\text{H}^+]\).`,
      [form(S`To find the concentration, we put the formula in the <b>form</b> \(\log A=c\) (the log alone), then use the exponential form \(A=10^c\).`),
        S`<b>Goal and plan.</b> This is the inverse question: undo the logarithm with a power of 10.`,
        S`<b>Put it in the form.</b> \(3.7=-\log[\text{H}^+]\), so \(\log[\text{H}^+]=-3.7\). By the definition of a logarithm, \([\text{H}^+]=10^{-3.7}\).`,
        S`<b>Evaluate.</b> \(10^{-3.7}=10^{0.3}\times10^{-4}\approx1.995\times10^{-4}\approx2.0\times10^{-4}\) mol/L.`,
        S`<b>Table to place the answer.</b> ${mt(["pH", S`\([\text{H}^+]=10^{-\text{pH}}\)`], [[S`\(3\)`, S`\(1.0\times10^{-3}\)`], [S`\(3.7\)`, S`\(2.0\times10^{-4}\)`], [S`\(4\)`, S`\(1.0\times10^{-4}\)`]])}`,
        S`<b>Check.</b> \(-\log\left(2.0\times10^{-4}\right)\approx3.70\) ✓`],
      S`\(\approx2.0\times10^{-4}\) mol/L`,
      plane({ view: { xmin: 0, xmax: 6, ymin: 0, ymax: 1.2 }, curves: [{ f: (p) => 10 ** -(p - 3), a: 2.95, color: "violet", label: "[H⁺] in units of 10⁻³" }], points: [{ x: 3, y: 1, label: "(3, 1)", color: "blue" }, { x: 3.7, y: 10 ** -0.7, label: "(3.7, 0.20)", color: "amber" }, { x: 4, y: 0.1, label: "(4, 0.1)", color: "blue" }], step: { x: 1, y: 0.2 }, xlabel: "pH", ylabel: "[H⁺] ÷ 10⁻³" })],
    ["Comparing two acids", S`Lemon juice has pH \(2.3\) and a tomato has pH \(4.3\). How many times more acidic is lemon juice?`,
      [form(S`To compare, we put each concentration in the <b>power form</b> \([\text{H}^+]=10^{-\text{pH}}\), then divide with \(\dfrac{10^m}{10^n}=10^{m-n}\).`),
        S`<b>Goal and plan.</b> "How many times" asks for a ratio of concentrations. Write each concentration as a power of 10 and divide.`,
        S`<b>Concentrations.</b> \([\text{H}^+]=10^{-\text{pH}}\): lemon \(10^{-2.3}\), tomato \(10^{-4.3}\).`,
        S`<b>Divide with the quotient law for exponents.</b> \(\dfrac{10^{-2.3}}{10^{-4.3}}=10^{-2.3-(-4.3)}=10^{2}=100\).`,
        S`<b>Table: each pH step is a factor of 10.</b> ${mt(["pH", S`\([\text{H}^+]\)`, "compared with pH 4.3"], [[S`\(2.3\)`, S`\(\approx5.0\times10^{-3}\)`, S`\(100\) times`], [S`\(3.3\)`, S`\(\approx5.0\times10^{-4}\)`, S`\(10\) times`], [S`\(4.3\)`, S`\(\approx5.0\times10^{-5}\)`, S`\(1\) time`]])}`,
        S`<b>Check.</b> \(0.0050\div0.000050=100\) ✓`],
      S`\(100\) times`,
      scale([[2.3, "lemon 2.3", "amber"], [4.3, "tomato 4.3", "red"], [7, "neutral", "green"]], -0.5, 14.5, "Two pH units apart: a factor of 10² = 100.")],
    ["Sound level", S`A sound has intensity \(I=10^{-3}\) W/m². Find its level in decibels, with \(I_0=10^{-12}\) W/m².`,
      [form(S`To find the level, we use the <b>formula form</b> \(\beta=10\log\dfrac I{I_0}\): define the values, then substitute them into the whole formula at once.`),
        S`<b>Goal and plan.</b> The decibel scale compares a sound with the faintest audible sound \(I_0\). Find the ratio first, then its logarithm.`,
        S`<b>Formula.</b> \(\beta=10\log\dfrac I{I_0}\).`,
        S`<b>Ratio.</b> \(\dfrac{10^{-3}}{10^{-12}}=10^{-3-(-12)}=10^9\): this sound is a billion times the threshold.`,
        S`<b>Logarithm.</b> \(\log10^9=9\), so \(\beta=10\times9=90\) dB.`,
        S`<b>Table of the scale.</b> ${mt([S`\(I\) (W/m²)`, S`\(\frac I{I_0}\)`, S`\(\beta\) (dB)`], [[S`\(10^{-12}\)`, S`\(1\)`, S`\(0\)`], [S`\(10^{-9}\)`, S`\(10^3\)`, S`\(30\)`], [S`\(10^{-6}\)`, S`\(10^6\)`, S`\(60\)`], [S`\(10^{-3}\)`, S`\(10^9\)`, S`\(90\)`], [S`\(1\)`, S`\(10^{12}\)`, S`\(120\)`]])} Each \(\times10\) in intensity adds 10 dB.`,
        S`<b>Check.</b> \(I_0\cdot10^{90/10}=10^{-12}\cdot10^9=10^{-3}\) ✓`],
      S`\(90\) dB`,
      plane({ view: { xmin: -13, xmax: 1, ymin: -10, ymax: 130 }, curves: [{ f: (e) => 10 * (e + 12), color: "violet", label: "β = 10 log(I / I₀)" }], points: [{ x: -12, y: 0, label: "(10⁻¹², 0)", color: "blue" }, { x: -3, y: 90, label: "(10⁻³, 90)", color: "amber" }, { x: 0, y: 120, label: "(1, 120)", color: "blue" }], step: { x: 1, y: 10 }, xlabel: "exponent of I", ylabel: "dB" })],
    ["Comparing earthquakes", S`One earthquake has magnitude \(7.2\) and another \(5.4\). How many times as intense is the first?`,
      [form(S`To compare, we put each intensity in the <b>power form</b> \(I=I_0\cdot10^{M}\), then divide with \(\dfrac{10^m}{10^n}=10^{m-n}\).`),
        S`<b>Goal and plan.</b> Each whole step of magnitude is a factor of 10 in intensity. Convert both magnitudes to intensities and divide.`,
        S`<b>Rule.</b> \(I=I_0\cdot10^M\), so \(\dfrac{I_1}{I_2}=\dfrac{I_0\cdot10^{7.2}}{I_0\cdot10^{5.4}}=10^{7.2-5.4}=10^{1.8}\). \(I_0\) cancels.`,
        S`<b>Evaluate.</b> \(10^{1.8}\approx63.1\).`,
        S`<b>Table of magnitude differences.</b> ${mt(["difference in M", "intensity ratio"], [[S`\(1\)`, S`\(10\)`], [S`\(1.8\)`, S`\(\approx63.1\)`], [S`\(2\)`, S`\(100\)`]])}`,
        S`<b>Check.</b> 1.8 is between 1 and 2, so the ratio must be between 10 and 100 ✓`],
      S`about \(63\) times as intense`,
      plane({ view: { xmin: 0, xmax: 2.5, ymin: 0, ymax: 120 }, curves: [{ f: (d) => 10 ** d, color: "violet", label: "ratio = 10^ΔM" }], points: [{ x: 1, y: 10, label: "(1, 10)", color: "blue" }, { x: 1.8, y: 63.1, label: "(1.8, 63.1)", color: "amber" }, { x: 2, y: 100, label: "(2, 100)", color: "blue" }], step: { x: 0.5, y: 20 }, xlabel: "ΔM", ylabel: "ratio" })],
  ]),

  practice([
    q("pH", S`Find the pH of a solution with \([\text{H}^+]=10^{-9}\) mol/L.`, num(9), "pH = −log[H⁺].", [S`\(-\log10^{-9}=9\).`], S`\(9\)`),
    q("concentration", S`A liquid has pH \(5\). Find \([\text{H}^+]\) in scientific notation; enter the exponent of 10.`, num(-5), "[H⁺] = 10^(−pH).", [S`\(10^{-5}\).`], S`\(-5\)`),
    q("decibels", S`A sound is \(10^5\) times the threshold intensity \(I_0\). Find its level in dB.`, num(50), "β = 10 log(I/I₀).", [S`\(10\log10^5=50\).`], S`\(50\)`),
    q("compare", S`How many times as intense is a magnitude \(6\) earthquake as a magnitude \(4\)?`, num(100), "10^(difference).", [S`\(10^{2}=100\).`], S`\(100\)`),
    q("which is true?", S`A pH of 3 compared with a pH of 6 is…`, choice(["1000 times more acidic", "2 times more acidic", "3 times more acidic", "1000 times less acidic"], 0), "Lower pH is more acidic.", [S`\(10^{6-3}=1000\).`], "1000 times more acidic"),
  ]),

  ...hard([
    ["Doubling a sound", S`(a) Show that doubling the intensity of a sound adds about \(3\) dB. (b) A rock concert is \(110\) dB and a busy street is \(80\) dB. How many times as intense is the concert?`,
      [form(S`To answer both parts, we put the intensity in the <b>power form</b> \(\dfrac I{I_0}=10^{\beta/10}\) (the decibel formula in exponential form). A factor such as \(2\) is also written as a power of 10: \(2=10^{\log2}\).`),
        S`<b>(a)</b> From \(\beta=10\log\dfrac I{I_0}\): \(\dfrac I{I_0}=10^{\beta/10}\). Write \(2=10^{\log2}\); then \(\dfrac{2I}{I_0}=10^{\log2}\cdot10^{\beta/10}=10^{\beta/10+\log2}\) (exponent law), so the new level is \(10\left(\frac\beta{10}+\log2\right)=\beta+10\log2\).`,
        S`<b>Value:</b> \(10\log2\approx3.01\) dB.`,
        S`<b>(b)</b> \(\dfrac{I_1}{I_2}=10^{(110-80)/10}=10^{3}=1000\).`,
        S`<b>Check (b):</b> each \(10\) dB is a factor of \(10\); three steps of \(10\) dB give \(10^3\) ✓`],
      S`(a) \(+3.01\) dB (b) \(1000\) times`],
    ["Diluting an acid", S`An acid has pH \(2.6\). It is diluted so that \([\text{H}^+]\) is divided by \(50\). Find the new pH.`,
      [form(S`To find the new pH, we put the concentration in the <b>power form</b> \([\text{H}^+]=10^{-\text{pH}}\), and the factor \(50\) as \(10^{\log50}\), so dividing is subtracting exponents.`),
        S`<b>Rule.</b> \([\text{H}^+]=10^{-\text{pH}}\). Write \(50=10^{\log50}\); then \(\dfrac{10^{-2.6}}{10^{\log50}}=10^{-(2.6+\log50)}\) (exponent law).`,
        S`<b>So the new pH is</b> \(2.6+\log50\approx2.6+1.699=4.30\).`,
        S`<b>Check:</b> \([\text{H}^+]=10^{-2.6}\approx2.51\times10^{-3}\); divided by \(50\): \(5.02\times10^{-5}\); \(-\log(5.02\times10^{-5})\approx4.30\) ✓`],
      S`pH \(\approx4.30\)`],
  ], [
    q("hard", S`A sound of \(65\) dB is how many times as intense as one of \(45\) dB?`, num(100), "Divide the difference by 10 first.", [S`\(10^{20/10}=100\).`], S`\(100\)`),
    q("hard", S`Find the pH when \([\text{H}^+]=4.5\times10^{-8}\) (two decimals).`, num(-L(4.5e-8), 0.01), "−log(4.5 × 10⁻⁸).", [S`\(\approx7.35\).`], S`\(\approx7.35\)`),
    q("hard", S`An earthquake is \(500\) times as intense as a magnitude \(4.1\) quake. Find its magnitude (one decimal).`, num(4.1 + L(500), 0.05), "Add log 500.", [S`\(4.1+\log500\approx4.1+2.70=6.8\).`], S`\(\approx6.8\)`),
  ]),

  wrapUp({
    qas: [
      ["Why use a logarithmic scale?", "It squeezes values that span many powers of 10 into a short, readable range."],
      ["What does a difference of 1 mean?", "A factor of 10 (for pH and magnitude); for decibels, 10 dB is a factor of 10."],
      ["How do I go back from a reading?", "Undo the logarithm with a power of 10: [H⁺] = 10^(−pH), I = I₀·10^(β/10)."],
      ["Why does pH go down as acidity goes up?", "Because of the minus sign in pH = −log[H⁺]."],
      ["How many decibels does doubling add?", "10 log 2 ≈ 3 dB."],
    ],
    summary: [
      "pH = −log[H⁺]; [H⁺] = 10^(−pH).",
      "β = 10 log(I/I₀); I = I₀·10^(β/10).",
      "Magnitude M = log(I/I₀); ratio of two quakes = 10^(M₁ − M₂).",
      "Equal steps on a log scale are equal ratios.",
    ],
    next: "6.6 reviews the whole chapter: exponentials, logarithms, their graphs, the power law and logarithmic scales.",
  }),
];
