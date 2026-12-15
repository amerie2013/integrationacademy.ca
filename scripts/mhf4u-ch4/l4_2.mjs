// MHF4U 4.2 — Trigonometric Ratios and Special Angles: exact values at special angles in radians, the CAST rule,
// reciprocal ratios, and ratios from a point on the terminal arm
import { intro, section, keyIdea, widget, examples, practice, wrapUp, watchOut, table, q, num, choice, hard, plane } from "./lib.mjs";
import { mt } from "../mhf4u-ch6/extab.mjs";
import { UC, ARM } from "./trigfig.mjs";
import { tv } from "../mcr3u-extables.mjs";
import { locate } from "./nl.mjs";

// number-line locations (owner's handwritten method)
const L56 = locate(5, 6), L54 = locate(5, 4), L116 = locate(11, 6);

export const TITLE = "4.2 Trigonometric Ratios and Special Angles";
export const ID = "1aae247b-f10a-4743-8e73-82121fd9dfc9";

const S = String.raw;
export const blocks = () => [
  intro({
    icon: "⭕",
    title: "Trigonometric Ratios and Special Angles",
    overview: S`A point on the unit circle at angle \(\theta\) has coordinates \((\cos\theta,\sin\theta)\). Two special triangles give exact values at \(\frac\pi6\), \(\frac\pi4\) and \(\frac\pi3\), and the symmetry of the circle carries those values to every quadrant. The reciprocal ratios \(\csc\), \(\sec\) and \(\cot\) follow by flipping the fractions.`,
    goals: [
      "state exact values of sin, cos and tan at special angles in radians;",
      "use a reference angle and the CAST rule in any quadrant;",
      "evaluate the reciprocal ratios csc, sec and cot;",
      "find all six ratios from a point on the terminal arm;",
      "evaluate expressions exactly, without a calculator.",
    ],
    curriculum: "B1.3 (exact values for special angles), B1.4 (determine reciprocal ratios and solve problems)",
    prior: [
      [S`\(\frac{5\pi}4\) in degrees?`, S`\(225^\circ\).`],
      [S`Hypotenuse of a right triangle with legs 1 and 1?`, S`\(\sqrt2\).`],
      [S`Which quadrant is \(\frac{2\pi}3\) in?`, S`Quadrant 2.`],
    ],
    words: [
      ["Reference angle", "the acute angle between the terminal arm and the x-axis", "of \\(\\frac{5\\pi}6\\) is \\(\\frac\\pi6\\)"],
      ["CAST rule", "which ratios are positive in each quadrant", "All, Sin, Tan, Cos"],
      ["Reciprocal ratios", "\\(\\csc=\\frac1\\sin,\\ \\sec=\\frac1\\cos,\\ \\cot=\\frac1\\tan\\)", ""],
      ["Terminal arm", "the rotating side of an angle in standard position", ""],
    ],
  }),

  section("📌 The special values", S`
  ${table(["θ", "0", "π/6", "π/4", "π/3", "π/2"], [
    ["sin θ", "0", "1/2", "√2/2", "√3/2", "1"],
    ["cos θ", "1", "√3/2", "√2/2", "1/2", "0"],
    ["tan θ", "0", "√3/3", "1", "√3", "not defined"],
  ])}
  ${plane(UC(60, "(1/2, √3/2)"), "At θ = π/3 the point on the unit circle is (1/2, √3/2).")}
  ${keyIdea(S`To find a ratio of any angle: (1) find the quadrant; (2) find the reference angle; (3) write the special value; (4) attach the sign from CAST. In Q1 all ratios are positive, in Q2 sine, in Q3 tangent and in Q4 cosine.`)}`),

  section("📌 Explore", S`<p>Drag the angle around the circle. Watch \(\cos\theta\) (the x-coordinate) and \(\sin\theta\) (the y-coordinate) change sign. Stop at \(150^\circ\), \(210^\circ\) and \(330^\circ\): each has the reference angle \(30^\circ\).</p>`),

  widget("ibUnitCircle", { init: 225 }),

  section("📌 Points on the terminal arm", S`
  <p>If \((x,y)\) is on the terminal arm and \(r=\sqrt{x^2+y^2}\), then \(\sin\theta=\frac yr\), \(\cos\theta=\frac xr\), \(\tan\theta=\frac yx\). The reciprocals flip each fraction: \(\csc\theta=\frac ry\), \(\sec\theta=\frac rx\), \(\cot\theta=\frac xy\).</p>
  ${watchOut([
    "csc is the reciprocal of sin, not of cos. The 'co' pairing is a trap.",
    "sec(π/2) and tan(π/2) are not defined because cos(π/2) = 0.",
    "sin⁻¹x is an inverse, not the reciprocal: csc x = 1/sin x.",
    "r is always positive. Only x and y carry signs.",
    "For calculators: cot x = 1/tan x. There is usually no cot key.",
  ])}`),

  examples([
    ["A Quadrant 2 angle", S`Find the exact value of \(\cos\dfrac{5\pi}6\).`,
      [S`<b>Number line.</b> Write the quadrant boundaries \(0,\ \frac\pi2,\ \pi,\ \frac{3\pi}2,\ 2\pi\) over the same denominator as the angle (6), then place \(\frac{5\pi}6\) between them. ${L56.table}`,
        S`<b>Quadrant.</b> ${L56.ineq}`,
        S`<b>Reference angle.</b> ${L56.ref}`,
        S`<b>Value at the reference angle.</b> \(\frac\pi6=30^\circ\) is a special angle: \(\cos\frac\pi6=\frac{\sqrt3}2\).`,
        S`<b>Sign (CAST).</b> In Q2 only sine (and its reciprocal cosecant) is positive, so cosine is negative: \(\cos\frac{5\pi}6=-\cos\frac\pi6=-\frac{\sqrt3}2\).`,
        S`<b>Table.</b> The Q2 angle has the same point as its reference angle, with the x-coordinate made negative. ${mt(["angle", S`point \((\cos\theta,\sin\theta)\)`, S`\(\cos\theta\)`], [[S`\(\frac\pi6\)`, S`\(\left(\frac{\sqrt3}2,\frac12\right)\)`, S`\(\frac{\sqrt3}2\)`], [S`\(\frac{5\pi}6\)`, S`\(\left(-\frac{\sqrt3}2,\frac12\right)\)`, S`\(-\frac{\sqrt3}2\)`]])}`,
        S`<b>Calculator check (radian mode).</b> \(\cos\frac{5\pi}6\approx-0.8660\) and \(-\frac{\sqrt3}2\approx-0.8660\) ✓`],
      S`\(-\dfrac{\sqrt3}2\)`,
      plane(UC(150, "(−√3/2, 1/2)"))],
    ["A Quadrant 3 angle", S`Find the exact value of \(\tan\dfrac{5\pi}4\).`,
      [S`<b>Number line.</b> Write the quadrant boundaries over the denominator 4 and place \(\frac{5\pi}4\). ${L54.table}`,
        S`<b>Quadrant.</b> ${L54.ineq}`,
        S`<b>Reference angle.</b> ${L54.ref}`,
        S`<b>Value at the reference angle.</b> \(\frac\pi4=45^\circ\) is a special angle: \(\tan\frac\pi4=1\).`,
        S`<b>Sign (CAST).</b> In Q3 only tangent (and cotangent) is positive: both coordinates are negative, so \(\frac yx\) is positive. \(\tan\frac{5\pi}4=+\tan\frac\pi4=1\).`,
        S`<b>Table.</b> ${mt(["angle", "point", S`\(\tan\theta=\frac yx\)`], [[S`\(\frac\pi4\)`, S`\(\left(\frac{\sqrt2}2,\frac{\sqrt2}2\right)\)`, S`\(1\)`], [S`\(\frac{5\pi}4\)`, S`\(\left(-\frac{\sqrt2}2,-\frac{\sqrt2}2\right)\)`, S`\(1\)`]])}`,
        S`<b>Calculator check (radian mode).</b> \(\tan\frac{5\pi}4=1\) ✓`],
      S`\(1\)`,
      plane(UC(225, "(−√2/2, −√2/2)"))],
    ["A reciprocal ratio", S`Find the exact value of \(\csc\dfrac{11\pi}6\).`,
      [S`<b>Number line.</b> Write the quadrant boundaries over the denominator 6 and place \(\frac{11\pi}6\). ${L116.table}`,
        S`<b>Quadrant.</b> ${L116.ineq}`,
        S`<b>Reference angle.</b> ${L116.ref}`,
        S`<b>Value at the reference angle.</b> Cosecant is the reciprocal of sine: \(\csc\frac\pi6=\dfrac1{\sin\frac\pi6}=\dfrac1{\frac12}=2\).`,
        S`<b>Sign (CAST).</b> In Q4 only cosine and secant are positive. Sine is negative there, so cosecant is negative too: \(\csc\frac{11\pi}6=-\csc\frac\pi6=-2\).`,
        S`<b>Table of all six ratios at \(\frac{11\pi}6\).</b> ${mt(["ratio", S`\(\sin\)`, S`\(\cos\)`, S`\(\tan\)`, S`\(\csc\)`, S`\(\sec\)`, S`\(\cot\)`], [["value", S`\(-\frac12\)`, S`\(\frac{\sqrt3}2\)`, S`\(-\frac{\sqrt3}3\)`, S`\(-2\)`, S`\(\frac{2\sqrt3}3\)`, S`\(-\sqrt3\)`]])}`,
        S`<b>Calculator check.</b> There is no csc key, so enter \(\csc\frac{11\pi}6=\dfrac1{\sin\left(\frac{11\pi}6\right)}\) in radian mode: \(\dfrac1{-0.5}=-2\) ✓`],
      S`\(-2\)`,
      plane(UC(330, "(√3/2, −1/2)"))],
    ["An exact expression", S`Evaluate \(\sin^2\dfrac\pi3+\cos\pi\).`,
      [S`<b>Rewrite the square.</b> \(\sin^2\frac\pi3\) means the sine squared, so write it with brackets: \(\left(\sin\frac\pi3\right)^2+\cos\pi\).`,
        S`<b>Substitute the exact values.</b> \(\frac\pi3=60^\circ\) is a special angle, so \(\sin\frac\pi3=\frac{\sqrt3}2\). The angle \(\pi\) lands on the boundary at the point \((-1,0)\), so \(\cos\pi=-1\): \(\left(\frac{\sqrt3}2\right)^2+(-1)\).`,
        S`<b>Square.</b> \(\left(\frac{\sqrt3}2\right)^2=\frac34\), so the expression is \(\frac34-1\).`,
        S`<b>Same denominator.</b> \(1=\frac44\), so \(\frac34-\frac44=-\frac14\).`,
        S`<b>Table.</b> ${mt(["term", "exact", "decimal"], [[S`\(\sin^2\frac\pi3\)`, S`\(\frac34\)`, S`\(0.75\)`], [S`\(\cos\pi\)`, S`\(-1\)`, S`\(-1\)`], ["sum", S`\(-\frac14\)`, S`\(-0.25\)`]])}`,
        S`<b>Calculator check.</b> \((0.8660)^2+(-1)\approx-0.25\) ✓`],
      S`\(-\dfrac14\)`,
      plane(UC(60, "π/3"))],
    ["A point on the terminal arm", S`The terminal arm of \(\theta\) passes through \((-3,4)\). Find all six ratios and \(\theta\).`,
      [S`<b>Sketch and label.</b> Plot \((-3,4)\) and draw the arm from the origin: \(x=-3\) (left) and \(y=4\) (up), so \(\theta\) is in Q2. ${plane(ARM(-3, 4, "(−3, 4)"))}`,
        S`<b>Radius.</b> Write the formula, then substitute: \(r=\sqrt{x^2+y^2}=\sqrt{(-3)^2+4^2}=\sqrt{9+16}=\sqrt{25}=5\).`,
        S`<b>Primary ratios.</b> Write each definition, then substitute: \(\sin\theta=\frac yr=\frac45\), \(\cos\theta=\frac xr=\frac{-3}5=-\frac35\), \(\tan\theta=\frac yx=\frac4{-3}=-\frac43\).`,
        S`<b>Reciprocal ratios.</b> Flip each fraction: \(\csc\theta=\frac ry=\frac54\), \(\sec\theta=\frac rx=\frac5{-3}=-\frac53\), \(\cot\theta=\frac xy=\frac{-3}4=-\frac34\).`,
        S`<b>Table of all six ratios.</b> ${tv(["\\(\\sin\\theta=\\frac yr\\)", "\\(\\cos\\theta=\\frac xr\\)", "\\(\\tan\\theta=\\frac yx\\)"], ["\\(\\frac45\\)", "\\(-\\frac35\\)", "\\(-\\frac43\\)"], ["\\(\\csc\\theta=\\frac ry\\)", "\\(\\sec\\theta=\\frac rx\\)", "\\(\\cot\\theta=\\frac xy\\)"], ["\\(\\frac54\\)", "\\(-\\frac53\\)", "\\(-\\frac34\\)"])}`,
        S`<b>The angle.</b> Each inverse key gives an angle; only the one in Q2 is \(\theta\). ${mt(["equation", "calculator", S`fix to Q2`, S`\(\theta\)`], [[S`\(\theta=\sin^{-1}\left(\frac45\right)\)`, S`\(53.13^\circ\) (Q1)`, S`\(180^\circ-53.13^\circ\)`, S`\(126.87^\circ\)`], [S`\(\theta=\cos^{-1}\left(-\frac35\right)\)`, S`\(126.87^\circ\) (Q2)`, "already in Q2", S`\(126.87^\circ\)`], [S`\(\theta=\tan^{-1}\left(\frac4{-3}\right)\)`, S`\(-53.13^\circ\) (Q4)`, S`\(-53.13^\circ+180^\circ\)`, S`\(126.87^\circ\)`]])} In radians: \(126.87^\circ\times\frac\pi{180^\circ}\approx2.21\).`,
        S`<b>Check.</b> \(\sin^2\theta+\cos^2\theta=\frac{16}{25}+\frac9{25}=1\) ✓`],
      S`\(\sin\theta=\frac45\), \(\cos\theta=-\frac35\), \(\tan\theta=-\frac43\), \(\csc\theta=\frac54\), \(\sec\theta=-\frac53\), \(\cot\theta=-\frac34\); \(\theta\approx126.87^\circ\approx2.21\)`],
  ]),
  practice([
    q("special angle", S`Find \(\sin\dfrac{3\pi}4\) as a decimal (4 decimals).`, num(0.7071, 0.001),
      "Q2, reference π/4.", [S`\(\frac{\sqrt2}2\approx0.7071\).`], S`\(0.7071\)`),
    q("special angle", S`Find \(\cos\dfrac{4\pi}3\).`, num(-0.5),
      "Q3, reference π/3.", [S`\(-\frac12\).`], S`\(-0.5\)`),
    q("special angle", S`Find \(\tan\dfrac{7\pi}4\).`, num(-1),
      "Q4, reference π/4.", [S`\(-1\).`], S`\(-1\)`),
    q("reciprocal", S`Find \(\sec\dfrac{2\pi}3\).`, num(-2),
      "Flip cos.", [S`\(\cos\frac{2\pi}3=-\frac12\).`], S`\(-2\)`),
    q("reciprocal", S`What is \(\cot\dfrac\pi6\)?`, choice([S`\(\sqrt3\)`, S`\(\dfrac{\sqrt3}3\)`, S`\(\dfrac12\)`, S`\(2\)`], 0),
      "Flip tan.", [S`\(\tan\frac\pi6=\frac{\sqrt3}3\), so \(\cot\frac\pi6=\sqrt3\).`], S`\(\sqrt3\)`),
  ]),

  ...hard([
    ["From one ratio to all", S`\(\cos\theta=-\dfrac5{13}\), and \(\pi\lt\theta\lt\dfrac{3\pi}2\). Find \(\sin\theta\), \(\tan\theta\) and \(\csc\theta\) exactly.`,
      [S`<b>Quadrant.</b> \(\pi\lt\theta\lt\frac{3\pi}2\), so \(\theta\) is in Q3, where \(x\lt0\) and \(y\lt0\).`,
        S`<b>Read x and r.</b> \(\cos\theta=\frac xr=\frac{-5}{13}\), so \(x=-5\) and \(r=13\) (r is always positive).`,
        S`<b>Find y.</b> \(r^2=x^2+y^2\): \(13^2=(-5)^2+y^2\), so \(169=25+y^2\), \(y^2=144\), \(y=\pm12\). In Q3, \(y=-12\).`,
        S`<b>Substitute into each definition.</b> \(\sin\theta=\frac yr=\frac{-12}{13}=-\frac{12}{13}\), \(\tan\theta=\frac yx=\frac{-12}{-5}=\frac{12}5\), \(\csc\theta=\frac ry=\frac{13}{-12}=-\frac{13}{12}\).`,
        S`<b>Check (CAST).</b> In Q3 only tangent is positive, and \(\frac{12}5\gt0\) while \(\sin\theta\) and \(\csc\theta\) are negative.`],
      S`\(\sin\theta=-\frac{12}{13},\ \tan\theta=\frac{12}5,\ \csc\theta=-\frac{13}{12}\)`,
      plane(ARM(-5, -12, "(−5, −12)"))],
    ["All solutions on an interval", S`Find all \(\theta\) in \([0,2\pi]\) with \(\sec\theta=-\sqrt2\).`,
      [S`<b>Rewrite with cosine.</b> \(\cos\theta=\dfrac1{\sec\theta}=\dfrac1{-\sqrt2}=-\dfrac{\sqrt2}2\).`,
        S`<b>Reference angle.</b> Ignore the sign: \(\cos\theta_r=\frac{\sqrt2}2\), so \(\theta_r=\frac\pi4=45^\circ\).`,
        S`<b>Quadrants (CAST).</b> Cosine is negative in Q2 and Q3.`,
        S`<b>Q2.</b> \(\theta=\pi-\theta_r=\pi-\frac\pi4=\frac{4\pi}4-\frac\pi4=\frac{3\pi}4\).`,
        S`<b>Q3.</b> \(\theta=\pi+\theta_r=\pi+\frac\pi4=\frac{4\pi}4+\frac\pi4=\frac{5\pi}4\).`,
        S`<b>Calculator check.</b> \(\dfrac1{\cos\left(\frac{3\pi}4\right)}=\dfrac1{\cos\left(\frac{5\pi}4\right)}\approx-1.414=-\sqrt2\).`],
      S`\(\theta=\dfrac{3\pi}4,\ \dfrac{5\pi}4\)`,
      plane(UC(135, "3π/4", [{ x: -Math.SQRT1_2, y: -Math.SQRT1_2, label: "5π/4", color: "red" }]))],
  ], [
    q("hard", S`Evaluate \(2\sin\dfrac\pi4\cos\dfrac\pi4\).`, num(1),
      "Multiply the exact values.", [S`\(2\cdot\frac{\sqrt2}2\cdot\frac{\sqrt2}2=1\).`], S`\(1\)`),
    q("hard", S`Evaluate \(\sin^2\dfrac{5\pi}6+\cos^2\dfrac{5\pi}6\).`, num(1),
      "Compute each square.", [S`\(\frac14+\frac34=1\).`], S`\(1\)`),
    q("hard", S`Evaluate \(\tan\dfrac\pi3\cot\dfrac\pi6\).`, num(3),
      "Both are √3.", [S`\(\sqrt3\cdot\sqrt3=3\).`], S`\(3\)`),
  ]),

  wrapUp({
    qas: [
      ["Why do special values come from triangles?", "Half a square gives π/4 and half an equilateral triangle gives π/6 and π/3, and both side ratios are exact."],
      ["Why is cos the x-coordinate?", "On the unit circle r = 1, so cos θ = x/r = x, and sin θ = y."],
      ["When is a reciprocal ratio not defined?", "When the original ratio is 0: csc 0 and cot 0, for example."],
      ["Why memorize only one quadrant?", "Reference angles carry the values to the other quadrants; only the sign changes."],
      ["Is sin²θ the same as sin θ²?", "No. sin²θ means (sin θ)², while sin θ² means the sine of θ²."],
    ],
    summary: [
      "Point on the unit circle: (cos θ, sin θ).",
      "Quadrant, reference angle, special value, CAST sign.",
      "csc = 1/sin, sec = 1/cos, cot = 1/tan.",
      "From (x, y): r = √(x² + y²); sin = y/r, cos = x/r, tan = y/x.",
    ],
    next: "4.3 uses the symmetry of the circle to write equivalent trigonometric expressions.",
  }),
];
