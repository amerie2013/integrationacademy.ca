// MPM2D Worksheet 7.1 — The Sine Law (teacher edition)
import { atriT, sceneT } from "./figT.mjs";
import { atri } from "../lib.mjs";
import { routine, triSAS, triSSS, sinD, cosD, fx } from "../routine.mjs";
const RT = routine("tex");
const R_ = String.raw;


const r = Math.PI / 180;
const alt = (A, B, c) => { const b = (c * Math.sin(B * r)) / Math.sin((180 - A - B) * r), x = b * Math.cos(A * r), h = b * Math.sin(A * r); return [{ seg: [[x, 0], [x, h]], color: "red", dash: true }, { text: "h", at: [x + 0.06 * c, h / 2], color: "red", bold: true }]; };

const x1 = RT.sideSine({ x: "b", X: "B", ax: 70, k: "a", K: "A", ak: 58, vk: 15 });
const x2 = RT.sideSine({ x: "q", X: "Q", ax: 80, k: "p", K: "P", ak: 43, vk: 9 });
const x3C = RT.third({ X: "C", a1: 64, a2: 43 }), x3 = RT.sideSine({ x: "a", X: "A", ax: 64, k: "c", K: "C", ak: 73, vk: 20 });
const x4 = RT.angleSine({ X: "A", x: "a", vx: 13, K: "B", k: "b", ak: 66, vk: 16 });
const x5 = RT.angleSine({ X: "X", x: "x", vx: 7.5, K: "Y", k: "y", ak: 78, vk: 9 }), x5Z = RT.third({ X: "Z", a1: 78, a2: x5.v, dp: 1 });
const x7B = RT.third({ X: "B", a1: 40, a2: 64 }), x7a = RT.sideSine({ x: "a", X: "A", ax: 40, k: "b", K: "B", ak: 76, vk: 25 }), x7c = RT.sideSine({ x: "c", X: "C", ax: 64, k: "b", K: "B", ak: 76, vk: 25 });
const x8 = RT.sideSine({ x: "a", X: "A", ax: 70, k: "c", K: "C", ak: 52, vk: 12 });
const x9C = RT.third({ X: "C", a1: 65, a2: 61 }), x9a = RT.sideSine({ x: "AC", X: "B", ax: 61, k: "AB", K: "C", ak: 54, vk: 300, dp: 1 }), x9b = RT.sideSine({ x: "BC", X: "A", ax: 65, k: "AB", K: "C", ak: 54, vk: 300, dp: 1 });
const EXAMPLES = [
  { title: "Find a side (AAS)", q: R_`In acute $\triangle ABC$, $\angle A=58^\circ$, $\angle B=70^\circ$ and $a=15$. Find $b$.`,
    fig: atriT(58, 70, 15 * sinD(52) / sinD(58), { a: "a = 15", b: "b = ?", A: "58°", B: "70°" }),
    steps: x1.steps, ans: R_`$b\approx${fx(x1.v, 1)}$` },
  { title: "Find a side (AAS)", q: R_`In acute $\triangle PQR$, $\angle P=43^\circ$, $\angle Q=80^\circ$ and $p=9$. Find $q$.`,
    fig: atriT(43, 80, 9 * sinD(57) / sinD(43), { a: "p = 9", b: "q = ?", A: "43°", B: "80°", names: ["P", "Q", "R"] }),
    steps: x2.steps, ans: R_`$q\approx${fx(x2.v, 1)}$` },
  { title: "Third angle first (ASA)", q: R_`In acute $\triangle ABC$, $\angle A=64^\circ$, $\angle B=43^\circ$ and $c=20$. Find $a$.`,
    fig: atriT(64, 43, 20, { c: "c = 20", a: "a = ?", A: "64°", B: "43°" }),
    steps: [...x3C.steps, ...x3.steps], ans: R_`$a\approx${fx(x3.v, 1)}$` },
  { title: "Find an angle", q: R_`In acute $\triangle ABC$, $a=13$, $b=16$ and $\angle B=66^\circ$. Find $\angle A$.`,
    fig: atriT(x4.v, 66, 16 * sinD(114 - x4.v) / sinD(66), { a: "a = 13", b: "b = 16", B: "66°", A: "?" }),
    steps: x4.steps, ans: R_`$\angle A\approx${x4.v}^\circ$` },
  { title: "Find an angle", q: R_`In acute $\triangle XYZ$, $x=7.5$, $y=9$ and $\angle Y=78^\circ$. Find $\angle X$ and $\angle Z$.`,
    fig: atriT(x5.v, 78, 9 * sinD(x5Z.v) / sinD(78), { a: "x = 7.5", b: "y = 9", B: "78°", A: "?", names: ["X", "Y", "Z"] }),
    steps: [...x5.steps, ...x5Z.steps], ans: R_`$\angle X\approx${x5.v}^\circ$, $\angle Z\approx${x5Z.v}^\circ$` },
  { title: "Developing the law", q: R_`In acute $\triangle ABC$, the altitude from $C$ has length $h$. Write $h$ two ways and show that $\frac a{\sin A}=\frac b{\sin B}$.`,
    fig: sceneT([...atri(56, 64, 9, { a: "a", b: "b", c: "c" }), ...alt(56, 64, 9)], 5.5, 340),
    steps: [R_`$h=b\sin A$ (left right triangle) and $h=a\sin B$ (right right triangle).`, R_`$a\sin B=b\sin A\Rightarrow\frac a{\sin A}=\frac b{\sin B}$.`], ans: R_`$\frac a{\sin A}=\frac b{\sin B}$` },
  { title: "Solve a triangle", q: R_`In acute $\triangle ABC$, $\angle A=40^\circ$, $\angle C=64^\circ$ and $b=25$. Solve the triangle.`,
    fig: atriT(40, 76, x7c.v, { b: "b = 25", a: "a = ?", c: "c = ?", A: "40°", C: "64°" }),
    steps: [...x7B.steps, ...x7a.steps, ...x7c.steps], ans: R_`$\angle B=76^\circ$, $a\approx${fx(x7a.v, 1)}$, $c\approx${fx(x7c.v, 1)}$` },
  { title: "Common ratio", q: R_`In a triangle, $c=12$ and $\angle C=52^\circ$. Find $\frac c{\sin C}$ and use it to find $a$ if $\angle A=70^\circ$.`,
    fig: atriT(70, 58, 12, { c: "c = 12", a: "a = ?", A: "70°", C: "52°" }),
    steps: [R_`Common ratio: $\dfrac{c}{\sin C}=\dfrac{12}{\sin52^\circ}\approx${fx(12 / sinD(52), 2)}$.`, ...x8.steps], ans: R_`$\approx${fx(12 / sinD(52), 2)}$; $a\approx${fx(x8.v, 1)}$` },
  { title: "Surveying", q: R_`Two markers $A$ and $B$ are $300$ m apart. A buoy $C$ makes $\angle CAB=65^\circ$ and $\angle CBA=61^\circ$. How far is the buoy from each marker?`,
    fig: atriT(65, 61, 300, { c: "300 m", b: "AC = ?", a: "BC = ?", A: "65°", B: "61°", names: ["A", "B", "C"], fill: "green", color: "green" }),
    steps: [...x9C.steps, ...x9a.steps, ...x9b.steps], ans: R_`$AC\approx${fx(x9a.v, 1)}$ m, $BC\approx${fx(x9b.v, 1)}$ m` },
];

const PROBLEMS = [
  { level: 1, q: String.raw`In acute $\triangle ABC$, $\angle A=50^\circ$, $\angle B=65^\circ$ and $a=10$. Find $b$.`, recap: "Find a side.", ans: String.raw`$\approx11.8$` },
  { level: 1, q: String.raw`In acute $\triangle ABC$, $\angle B=75^\circ$, $\angle C=55^\circ$ and $b=18$. Find $c$.`, recap: "Find a side.", ans: String.raw`$\approx15.3$` },
  { level: 1, q: String.raw`In acute $\triangle ABC$, $a=6$, $b=8$ and $\angle B=70^\circ$. Find $\angle A$.`, recap: "Find an angle.", ans: String.raw`$\approx44.8^\circ$` },
  { level: 2, q: String.raw`Find $a$ and $b$ in the triangle shown.`, recap: "ASA.", ans: String.raw`$\angle C=58^\circ$; $a\approx12.3$, $b\approx15.9$`, fig: atriT(48, 74, 14, { c: "14", a: "a", b: "b", A: "48°", B: "74°" }) },
  { level: 2, q: String.raw`In acute $\triangle ABC$, $a=20$, $\angle A=80^\circ$ and $b=15$. Find $\angle B$, $\angle C$ and $c$.`, recap: "SSA, then solve.", ans: String.raw`$\angle B\approx47.6^\circ$, $\angle C\approx52.4^\circ$, $c\approx16.1$` },
  { level: 2, q: String.raw`Show the steps that develop the sine law from the altitude in the triangle shown.`, recap: "Develop the law.", ans: String.raw`$h=b\sin A=a\sin B$, so $\frac a{\sin A}=\frac b{\sin B}$`, fig: sceneT([...atri(62, 57, 9, { a: "a", b: "b", c: "c" }), ...alt(62, 57, 9)], 5.5, 340) },
  { level: 2, q: String.raw`In acute $\triangle PQR$, $\angle P=72^\circ$, $\angle R=48^\circ$ and $q=12$. Find $p$.`, recap: "Third angle first.", ans: String.raw`$\angle Q=60^\circ$; $p\approx13.2$` },
  { level: 2, q: String.raw`Explain why the sine law cannot be used directly when you know only three sides of a triangle.`, recap: "When it fails.", ans: "no side is known together with its opposite angle; use the cosine law" },
  { level: 3, space: 5, q: String.raw`Points $A$ and $B$ are $80$ m apart on a riverbank. A tree $C$ on the other bank makes $\angle CAB=72^\circ$ and $\angle CBA=63^\circ$. Find $AC$ and the width of the river.`, recap: "River width.", ans: String.raw`$AC\approx100.8$ m; width $\approx95.9$ m`, fig: atriT(72, 63, 80, { c: "80 m", A: "72°", B: "63°", names: ["A", "B", "C"], fill: "green", color: "green" }) },
  { level: 3, space: 5, q: String.raw`Show that in a right triangle (with $\angle C=90^\circ$) the sine law gives $\sin A=\frac ac$.`, recap: "Right-triangle check.", ans: String.raw`$\frac a{\sin A}=\frac c{\sin90^\circ}=c$` },
  { level: 3, space: 5, q: String.raw`In acute $\triangle ABC$, $\angle A=2\angle B$, $\angle C=72^\circ$ and $c=10$. Find $a$ and $b$.`, recap: "Angles from a relation.", ans: String.raw`$3\angle B=108^\circ$: $B=36^\circ$, $A=72^\circ$; $a=10$, $b\approx6.2$` },
  { level: 3, space: 5, q: String.raw`Two lighthouses are $12$ km apart. A ship is seen at $55^\circ$ from one and $68^\circ$ from the other (angles measured from the line joining them). Which lighthouse is the ship closer to, and how far is it?`, recap: "Ship position.", ans: String.raw`third angle $57^\circ$; closer to the $68^\circ$ lighthouse: $\frac{12\sin55^\circ}{\sin57^\circ}\approx11.7$ km` },
  { level: 3, space: 5, q: String.raw`A student writes $\frac a{\sin B}=\frac b{\sin A}$. Explain the error using a sketch and correct it.`, recap: "Find the error.", ans: String.raw`each side must be divided by the sine of its opposite angle: $\frac a{\sin A}=\frac b{\sin B}$` },
];

export const WS = {
  code: "7.1",
  title: "The Sine Law",
  bigideas: String.raw`An altitude from $C$ splits an acute triangle into two right triangles, so $h=b\sin A=a\sin B$, which gives the sine law $\frac a{\sin A}=\frac b{\sin B}=\frac c{\sin C}$. Use it when a side and its opposite angle are known, plus one more part (AAS, ASA after finding the third angle, or SSA). Put the unknown on top; to find an angle, solve for its sine and use $\sin^{-1}$.`,
  goals: ["Develop the sine law from an altitude.", "Find sides (AAS, ASA).", "Find angles (SSA in acute triangles).", "Solve surveying problems."],
  curriculum: "T3",
  vocab: [["Sine law", "$\\frac a{\\sin A}=\\frac b{\\sin B}=\\frac c{\\sin C}$"], ["Opposite side", "$a$ is across from $\\angle A$"], ["Altitude", "perpendicular from a vertex"]],
  hook: String.raw`Give the class a triangle with no right angle and ask them to find a side using SOH CAH TOA. Let them discover that they need to draw an altitude.`,
  concepts: [
    ["1. Development", String.raw`$h=b\sin A=a\sin B$.
${sceneT([...atri(58, 66, 9, { a: "a", b: "b", c: "c" }), ...alt(58, 66, 9)], 5.5, 340)}`],
    ["2. Finding a side", String.raw`Unknown first: $\dfrac{b}{\sin B}=\dfrac{a}{\sin A}$. Substitute, then move $\sin B$ from the left denominator to the right numerator: $b=\dfrac{a\sin B}{\sin A}$. Calculate.`],
    ["3. Finding an angle", String.raw`Unknown first: $\dfrac{\sin A}{a}=\dfrac{\sin B}{b}$. Substitute, then move $a$ to the right numerator: $\sin A=\dfrac{a\sin B}{b}$. Calculate, then $\angle A=\sin^{-1}(\dots)$.`],
  ],
  tips: ["Pair sides with opposite angles.", "Third angle first.", "Unknown first, then move the left denominator to the right numerator.", "Degree mode.", "Largest side ↔ largest angle."],
  examples: EXAMPLES,
  problems: PROBLEMS,
};
