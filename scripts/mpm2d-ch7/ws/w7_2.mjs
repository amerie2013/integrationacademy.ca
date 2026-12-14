// MPM2D Worksheet 7.2 — The Cosine Law (teacher edition)
import { atriT, sceneT, polygon } from "./figT.mjs";
import { routine, triSAS, triSSS, sinD, cosD, fx } from "../routine.mjs";
const RT = routine("tex");
const R_ = String.raw;


const r = Math.PI / 180;
// triangle from SAS: sides b (AC) and c (AB) with angle A between them
const sas = (b, c, A, l = {}) => { const C = [b * Math.cos(A * r), b * Math.sin(A * r)]; return sceneT(polygon([[0, 0], [c, 0], C], { sides: [l.c ?? "", l.a ?? "", l.b ?? ""], names: l.names ?? ["A", "B", "C"], angles: l.A ? [[0, l.A]] : [] }), l.width ?? 5.5, 340); };
const sss = (a, b, c, l = {}) => { const A = Math.acos((b * b + c * c - a * a) / (2 * b * c)) / r; return sas(b, c, A, { a: l.a ?? String(a), b: l.b ?? String(b), c: l.c ?? String(c), A: l.A, names: l.names }); };

const y1 = RT.sideCos({ x: "a", X: "A", ax: 52, s1: "b", v1: 8, s2: "c", v2: 9 });
const y2 = RT.sideCos({ x: "c", X: "C", ax: 72, s1: "a", v1: 12, s2: "b", v2: 15 });
const y3 = RT.sideCos({ x: "p", X: "P", ax: 55, s1: "q", v1: 20, s2: "r", v2: 17 });
const y4 = RT.angleCos({ X: "A", x: "a", vx: 8, s1: "b", v1: 9, s2: "c", v2: 10 });
const y5 = RT.angleCos({ X: "C", x: "c", vx: 15, s1: "a", v1: 10, s2: "b", v2: 13 });
const y8 = RT.sideCos({ x: "a", X: "A", ax: 62, s1: "b", v1: 250, s2: "c", v2: 180, dp: 1 });
const y9 = RT.sideCos({ x: "a", X: "A", ax: 66, s1: "b", v1: 30, s2: "c", v2: 24 });
const EXAMPLES = [
  { title: "SAS: third side", q: R_`In acute $\triangle ABC$, $b=8$, $c=9$ and $\angle A=52^\circ$. Find $a$.`,
    fig: sas(8, 9, 52, { b: "b = 8", c: "c = 9", a: "a = ?", A: "52°" }),
    steps: y1.steps, ans: R_`$a\approx${fx(y1.v, 1)}$` },
  { title: "SAS: third side", q: R_`In acute $\triangle ABC$, $a=12$, $b=15$ and $\angle C=72^\circ$. Find $c$.`,
    fig: atriT(180 - 72 - triSAS(15, 12, 72).B, triSAS(15, 12, 72).B, y2.v, { a: "a = 12", b: "b = 15", c: "c = ?", C: "72°" }),
    steps: [R_`$\angle C$ is between $a$ and $b$, so the unknown side is $c$.`, ...y2.steps], ans: R_`$c\approx${fx(y2.v, 1)}$` },
  { title: "SAS with larger sides", q: R_`In acute $\triangle PQR$, $q=20$, $r=17$ and $\angle P=55^\circ$. Find $p$.`,
    fig: sas(20, 17, 55, { b: "q = 20", c: "r = 17", a: "p = ?", A: "55°", names: ["P", "Q", "R"] }),
    steps: y3.steps, ans: R_`$p\approx${fx(y3.v, 1)}$` },
  { title: "SSS: an angle", q: R_`A triangle has sides $8$, $9$ and $10$. Find the angle opposite $8$.`,
    fig: sss(8, 9, 10, { A: "?" }),
    steps: [R_`Label $a=8$ (opposite the angle we want), $b=9$, $c=10$.`, ...y4.steps], ans: R_`$\approx${y4.v}^\circ$` },
  { title: "SSS: the largest angle", q: R_`A triangle has sides $10$, $13$ and $15$. Find its largest angle. Is it acute?`,
    fig: atriT(triSSS(10, 13, 15).A, triSSS(10, 13, 15).B, 15, { a: "10", b: "13", c: "15", C: "?" }),
    steps: [R_`The largest angle is opposite the longest side: label $c=15$, $a=10$, $b=13$.`, ...y5.steps, R_`$${y5.v}^\circ<90^\circ$: acute.`], ans: R_`$\approx${y5.v}^\circ$; yes` },
  { title: "Developing the law", q: R_`The altitude from $C$ meets $AB$ at a point $x$ from $A$. Show that $a^2=b^2+c^2-2bc\cos A$.`,
    fig: sceneT([...polygon([[0, 0], [10, 0], [4, 6.5]], { names: ["A", "B", "C"], sides: ["", "a", "b"], angles: [[0, "A"]] }), { seg: [[4, 0], [4, 6.5]], color: "red", dash: true }, { text: "h", at: [4.5, 3.2], color: "red", bold: true }, { text: "x", at: [2, -0.7], color: "green", bold: true }, { text: "c − x", at: [7, -0.7], color: "green", bold: true }], 5.5, 340),
    steps: [R_`$h^2=b^2-x^2$ and $a^2=h^2+(c-x)^2=b^2+c^2-2cx$.`, R_`$x=b\cos A$, so $a^2=b^2+c^2-2bc\cos A$.`], ans: "the cosine law" },
  { title: "Back to Pythagoras", q: R_`What does the cosine law become when $\angle A=90^\circ$? Why?`,
    fig: sas(6, 8, 90, { b: "b", c: "c", a: "a", A: "90°" }),
    steps: [R_`$a^2=b^2+c^2-2bc\cos90^\circ$.`, R_`$\cos90^\circ=0$, so $a^2=b^2+c^2$.`], ans: "the Pythagorean theorem" },
  { title: "A pilot's route", q: R_`A pilot flies $250$ km, turns, and flies $180$ km. The angle between the two legs at the turn is $62^\circ$. How far is the plane from the start?`,
    fig: sas(250, 180, 62, { b: "b = 250 km", c: "c = 180 km", a: "a = ?", A: "62°", names: ["A (turn)", "", ""] }),
    steps: [R_`Label: $A$ is the turn, $b=250$, $c=180$, and $a$ is the distance from the start.`, ...y8.steps], ans: R_`about $${fx(y8.v, 0)}$ km` },
  { title: "Across a pool", q: R_`From one corner, two sides of a triangular pool are $30$ m and $24$ m with a $66^\circ$ angle between them. How long is the third side?`,
    fig: sas(30, 24, 66, { b: "30 m", c: "24 m", a: "a = ?", A: "66°", fill: "blue" }),
    steps: [R_`Label: $A$ is the corner, $b=30$, $c=24$, and $a$ is the third side.`, ...y9.steps], ans: R_`about $${fx(y9.v, 1)}$ m` },
];

const PROBLEMS = [
  { level: 1, q: String.raw`In acute $\triangle ABC$, $b=10$, $c=12$ and $\angle A=50^\circ$. Find $a$.`, recap: "SAS.", ans: String.raw`$\approx9.5$` },
  { level: 1, q: String.raw`In acute $\triangle ABC$, $a=7$, $b=11$ and $\angle C=65^\circ$. Find $c$.`, recap: "SAS.", ans: String.raw`$\approx10.2$` },
  { level: 1, q: String.raw`A triangle has sides $6$, $7$ and $9$. Find the angle opposite $6$.`, recap: "SSS.", ans: String.raw`$\approx41.8^\circ$` },
  { level: 2, q: String.raw`Find the largest angle of the triangle shown and decide whether it is acute.`, recap: "Largest angle.", ans: String.raw`opposite $9$: $\approx87.3^\circ$; acute`, fig: sss(9, 7, 6, { a: "9", b: "7", c: "6" }) },
  { level: 2, q: String.raw`A triangle has sides $13$, $14$ and $15$. Find the angle opposite $15$.`, recap: "SSS.", ans: String.raw`$\approx67.4^\circ$` },
  { level: 2, q: String.raw`From a corner of a park, two straight paths run $260$ m and $220$ m with a $55^\circ$ angle between them. How far apart are their far ends?`, recap: "Park paths.", ans: String.raw`$\approx224.5$ m` },
  { level: 2, q: String.raw`A triangular lot has sides $30$ m, $40$ m and $45$ m. Find its largest and smallest angles.`, recap: "Lot angles.", ans: String.raw`$\approx78.6^\circ$ and $\approx40.8^\circ$` },
  { level: 2, q: String.raw`Find $x$ in the triangle shown.`, recap: "SAS figure.", ans: String.raw`$x^2=64+100-160\cos58^\circ$: $\approx8.9$`, fig: sas(8, 10, 58, { b: "8", c: "10", a: "x", A: "58°" }) },
  { level: 3, space: 5, q: String.raw`Develop the cosine law $a^2=b^2+c^2-2bc\cos A$ from an altitude, explaining each step.`, recap: "Develop the law.", ans: String.raw`$h^2=b^2-x^2$, $a^2=h^2+(c-x)^2$, $x=b\cos A$` },
  { level: 3, space: 5, q: String.raw`Two sides of a triangle are $8$ and $11$. For which included angles is the third side shorter than $8$? (Try the angle that makes it exactly $8$.)`, recap: "Find the angle.", ans: String.raw`$64=185-176\cos A$: $\cos A=\frac{121}{176}$, $A\approx46.6^\circ$; angles below that` },
  { level: 3, space: 5, q: String.raw`A student computes $a^2=8^2+9^2-2(8)(9)\cos52^\circ$ as $(145-144)\cos52^\circ$. Explain the error and find the correct value of $a$.`, recap: "Find the error.", ans: String.raw`multiply $144\cos52^\circ$ first: $a\approx7.51$` },
  { level: 3, space: 5, q: String.raw`Explain why, in an acute triangle, $a^2<b^2+c^2$ for every side.`, recap: "Acute test.", ans: String.raw`$\cos A>0$, so $2bc\cos A>0$ is subtracted` },
  { level: 3, space: 5, q: String.raw`Two ships leave port at the same time on courses $47^\circ$ apart, at $18$ km/h and $22$ km/h. How far apart are they after one hour?`, recap: "Ships.", ans: String.raw`$\approx16.4$ km` },
];

export const WS = {
  code: "7.2",
  title: "The Cosine Law",
  bigideas: String.raw`An altitude from $C$ splits $c$ into $x=b\cos A$ and $c-x$. The Pythagorean theorem in both right triangles gives the cosine law $a^2=b^2+c^2-2bc\cos A$. Use it for two sides and the included angle (SAS) to find the third side, or three sides (SSS) to find an angle with $\cos A=\frac{b^2+c^2-a^2}{2bc}$. At $90^\circ$ it is the Pythagorean theorem.`,
  goals: ["Develop the cosine law.", "Find the third side (SAS).", "Find angles (SSS).", "Solve distance problems."],
  curriculum: "T3",
  vocab: [["Cosine law", "$a^2=b^2+c^2-2bc\\cos A$"], ["Included angle", "between the two given sides"], ["SSS", "three sides known"]],
  hook: String.raw`Ask: two hikers leave the same point on paths 64° apart. How far apart are they after walking 3 km and 4 km? Why doesn't Pythagoras work?`,
  concepts: [
    ["1. Development", String.raw`Pythagoras twice with an altitude.
${sceneT([...polygon([[0, 0], [10, 0], [4, 6.5]], { names: ["A", "B", "C"], sides: ["c", "a", "b"] }), { seg: [[4, 0], [4, 6.5]], color: "red", dash: true }], 5, 320)}`],
    ["2. SAS (a side)", String.raw`Unknown first: $a^2=b^2+c^2-2bc\cos A$. Substitute, simplify to $a^2=\dots$, then $a=\sqrt{\dots}$.`],
    ["3. SSS (an angle)", String.raw`Unknown first: $\cos A=\dfrac{b^2+c^2-a^2}{2bc}$. Substitute, simplify, then $\angle A=\cos^{-1}(\dots)$. Largest angle first.`],
  ],
  tips: ["Use the included angle.", "Multiply 2bc cos A first.", "Take the square root.", "Largest angle first in SSS.", "At 90°: Pythagoras."],
  examples: EXAMPLES,
  problems: PROBLEMS,
};
