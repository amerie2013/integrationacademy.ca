// MPM2D Worksheet 7.3 — Choosing the Right Law (teacher edition)
import { atriT, rtA, sceneT, polygon } from "./figT.mjs";
import { routine, triSAS, triSSS, sinD, cosD, fx } from "../routine.mjs";
const RT = routine("tex");
const R_ = String.raw;


const r = Math.PI / 180;
const sas = (b, c, A, l = {}) => { const C = [b * Math.cos(A * r), b * Math.sin(A * r)]; return sceneT(polygon([[0, 0], [c, 0], C], { sides: [l.c ?? "", l.a ?? "", l.b ?? ""], names: ["A", "B", "C"], angles: l.A ? [[0, l.A]] : [] }), 5.5, 340); };

const z1 = RT.sideSine({ x: "b", X: "B", ax: 70, k: "a", K: "A", ak: 55, vk: 13 });
const z2 = RT.sideCos({ x: "a", X: "A", ax: 58, s1: "b", v1: 8, s2: "c", v2: 10 });
const z3 = RT.angleCos({ X: "A", x: "a", vx: 9, s1: "b", v1: 11, s2: "c", v2: 12 });
const z5 = RT.angleSine({ X: "A", x: "a", vx: 10, K: "B", k: "b", ak: 74, vk: 12 }), z5C = RT.third({ X: "C", a1: 74, a2: z5.v, dp: 1 });
const z6a = RT.sideCos({ x: "a", X: "A", ax: 49, s1: "b", v1: 11, s2: "c", v2: 13 });
const z6B = RT.angleSine({ X: "B", x: "b", vx: 11, K: "A", k: "a", ak: 49, vk: z6a.v }), z6C = RT.third({ X: "C", a1: 49, a2: z6B.v, dp: 1 });
const z7C = RT.third({ X: "C", a1: 62, a2: 48 });
const z7a = RT.sideSine({ x: "a", X: "A", ax: 62, k: "c", K: "C", ak: 70, vk: 16 }), z7b = RT.sideSine({ x: "b", X: "B", ax: 48, k: "c", K: "C", ak: 70, vk: 16 });
const EXAMPLES = [
  { title: "AAS: sine law", q: R_`In acute $\triangle ABC$, $\angle A=55^\circ$, $\angle B=70^\circ$ and $a=13$. Which law? Find $b$.`,
    fig: atriT(55, 70, 13 * sinD(55) / sinD(55), { a: "a = 13", b: "b = ?", A: "55°", B: "70°" }),
    steps: [R_`$a$ and $\angle A$ are a known pair: sine law.`, ...z1.steps], ans: R_`$b\approx${fx(z1.v, 1)}$` },
  { title: "SAS: cosine law", q: R_`In acute $\triangle ABC$, $b=8$, $c=10$ and $\angle A=58^\circ$. Find $a$.`,
    fig: sas(8, 10, 58, { b: "b = 8", c: "c = 10", a: "a = ?", A: "58°" }),
    steps: [R_`No known pair: cosine law.`, ...z2.steps], ans: R_`$a\approx${fx(z2.v, 1)}$` },
  { title: "SSS: cosine law", q: R_`A triangle has sides $9$, $11$ and $12$. Find its smallest angle.`,
    fig: atriT(triSSS(9, 11, 12).A, triSSS(9, 11, 12).B, 12, { a: "9", b: "11", c: "12", A: "?" }),
    steps: [R_`No known angle: cosine law. The smallest angle is opposite $9$: label $a=9$, $b=11$, $c=12$.`, ...z3.steps], ans: R_`$\approx${z3.v}^\circ$` },
  { title: "Right triangle: ratios", q: R_`A right triangle has hypotenuse $14$ and a $36^\circ$ angle. Find the side opposite it.`,
    fig: rtA(36, { hyp: "14", opp: "x", theta: "36°" }),
    steps: [R_`A right angle: no law needed.`, R_`Unknown first: $\sin36^\circ=\dfrac{x}{14}$.`, R_`Move $14$ to the other side: $x=14\sin36^\circ\approx${fx(14 * sinD(36), 2)}$.`], ans: R_`$\approx${fx(14 * sinD(36), 1)}$` },
  { title: "SSA: sine law", q: R_`In acute $\triangle ABC$, $a=10$, $b=12$ and $\angle B=74^\circ$. Find $\angle A$ and $\angle C$.`,
    fig: atriT(z5.v, 74, 12 * sinD(z5C.v) / sinD(74), { a: "a = 10", b: "b = 12", B: "74°", A: "?" }),
    steps: [R_`$b$ and $\angle B$ are a known pair: sine law.`, ...z5.steps, ...z5C.steps], ans: R_`$${z5.v}^\circ$ and $${z5C.v}^\circ$` },
  { title: "Both laws", q: R_`In acute $\triangle ABC$, $b=11$, $c=13$ and $\angle A=49^\circ$. Solve the triangle.`,
    fig: sas(11, 13, 49, { b: "b = 11", c: "c = 13", a: "a = ?", A: "49°" }),
    steps: [R_`SAS: cosine law first.`, ...z6a.steps, R_`Now $a$ and $\angle A$ are a pair: sine law.`, ...z6B.steps, ...z6C.steps], ans: R_`$a\approx${fx(z6a.v, 1)}$, $\angle B\approx${z6B.v}^\circ$, $\angle C\approx${z6C.v}^\circ$` },
  { title: "ASA with the side between", q: R_`In acute $\triangle ABC$, $\angle A=62^\circ$, $\angle B=48^\circ$ and $c=16$. Find $a$ and $b$.`,
    fig: atriT(62, 48, 16, { c: "c = 16", A: "62°", B: "48°", a: "a = ?", b: "b = ?" }),
    steps: [...z7C.steps, R_`Now $c$ and $\angle C$ are a pair: sine law.`, ...z7a.steps, ...z7b.steps], ans: R_`$a\approx${fx(z7a.v, 1)}$, $b\approx${fx(z7b.v, 1)}$` },
  { title: "Spot the case", q: R_`Which law is needed first? (a) $a$, $b$, $\angle C$ (b) $\angle A$, $\angle B$, $c$ (c) $a$, $b$, $c$ (d) $a$, $\angle A$, $b$.`,
    fig: atriT(58, 64, 9, { a: "a", b: "b", c: "c" }, 4.5),
    steps: [R_`(a) SAS: cosine. (b) ASA: sine (after $\angle C$). (c) SSS: cosine. (d) SSA: sine.`], ans: "cosine, sine, cosine, sine" },
  { title: "A common mix-up", q: R_`A student uses the cosine law with $b=9$, $c=12$ and $\angle B=50^\circ$. Why is that not SAS, and what should be used?`,
    fig: atriT(55, 50, 12, { b: "b = 9", c: "c = 12", B: "50°" }),
    steps: [R_`$\angle B$ is opposite $b$, not between $b$ and $c$.`, R_`$b$ and $\angle B$ are a pair: use the sine law, unknown first, $\dfrac{\sin C}{c}=\dfrac{\sin B}{b}$.`], ans: "it is SSA; use the sine law" },
];

const PROBLEMS = [
  { level: 1, q: String.raw`Which law finds $c$ when $a$, $b$ and $\angle C$ are known?`, recap: "Choose.", ans: "cosine law (SAS)" },
  { level: 1, q: String.raw`Which law finds $b$ when $\angle A$, $\angle B$ and $a$ are known?`, recap: "Choose.", ans: "sine law (AAS)" },
  { level: 1, q: String.raw`Which law finds an angle when all three sides are known?`, recap: "Choose.", ans: "cosine law (SSS)" },
  { level: 2, q: String.raw`Solve the triangle shown.`, recap: "SAS, then sine.", ans: String.raw`$a\approx9.5$; $\angle B\approx54.0^\circ$ (opposite $10$), $\angle C\approx76.0^\circ$`, fig: sas(10, 12, 50, { b: "10", c: "12", a: "a", A: "50°" }) },
  { level: 2, q: String.raw`In acute $\triangle ABC$, $\angle B=66^\circ$, $\angle C=51^\circ$ and $a=20$. Find $b$ and $c$.`, recap: "ASA.", ans: String.raw`$\angle A=63^\circ$; $b\approx20.5$, $c\approx17.4$` },
  { level: 2, q: String.raw`Find all three angles of a triangle with sides $5$, $6$ and $7$.`, recap: "SSS.", ans: String.raw`$\approx44.4^\circ$, $57.1^\circ$, $78.5^\circ$` },
  { level: 2, q: String.raw`In acute $\triangle ABC$, $a=14$, $\angle A=72^\circ$ and $c=11$. Find $\angle C$.`, recap: "SSA.", ans: String.raw`$\approx48.4^\circ$` },
  { level: 2, q: String.raw`A right triangle has legs $5$ and $9$. Find its smaller acute angle. Why is no law needed?`, recap: "Right triangle.", ans: String.raw`$\tan^{-1}\frac59\approx29.1^\circ$; it has a right angle` },
  { level: 3, space: 5, q: String.raw`Make a flow chart that decides which tool to use for any triangle you are given.`, recap: "Flow chart.", ans: "right angle? → ratios; side–angle pair? → sine law; otherwise → cosine law" },
  { level: 3, space: 5, q: String.raw`Solve the triangle with $\angle A=58^\circ$, $b=15$ and $c=18$ completely. Show how you checked your answer.`, recap: "Solve and check.", ans: String.raw`$a\approx16.2$; $\angle B\approx51.7^\circ$, $\angle C\approx70.3^\circ$; angles add to $180^\circ$` },
  { level: 3, space: 5, q: String.raw`Can you solve a triangle if you know only its three angles? Explain.`, recap: "AAA.", ans: "no: the shape is fixed but not the size — infinitely many similar triangles" },
  { level: 3, space: 5, q: String.raw`Explain why both laws reduce to familiar right-triangle facts when one angle is $90^\circ$.`, recap: "Right angle.", ans: String.raw`sine law: $\sin A=\frac ac$; cosine law: $\cos90^\circ=0$ gives Pythagoras` },
  { level: 3, space: 5, q: String.raw`Two sides of an acute triangle are $9$ and $13$ and the angle opposite $13$ is $70^\circ$. Solve the triangle, explaining your choice of law at each step.`, recap: "SSA solve.", ans: String.raw`sine law: $\angle$ opposite $9\approx40.6^\circ$; third angle $\approx69.4^\circ$; third side $\approx12.96$` },
];

export const WS = {
  code: "7.3",
  title: "Choosing the Right Law",
  bigideas: String.raw`If the triangle has a right angle, use the primary ratios. Otherwise ask whether a side is known together with its opposite angle: if yes (AAS, ASA after the third angle, or SSA in an acute triangle), use the sine law; if not (SAS or SSS), use the cosine law first — it creates a side–angle pair, and the sine law finishes the triangle. Check that the angles add to $180^\circ$ and the sides are in the same order as their opposite angles.`,
  goals: ["Classify the given information.", "Choose the law.", "Solve whole triangles with both laws.", "Check solutions."],
  curriculum: "T3",
  vocab: [["AAS/ASA", "two angles and a side"], ["SAS", "two sides and the included angle"], ["SSS", "three sides"]],
  hook: String.raw`Show four triangles with different information marked and ask the class to sort them into “sine law” and “cosine law” before any calculation.`,
  concepts: [
    ["1. The key question", String.raw`Is a side known with its opposite angle?`],
    ["2. Decision", String.raw`Right angle → ratios; pair → sine; SAS/SSS → cosine.
${atriT(58, 64, 9, { a: "a", b: "b", c: "c" }, 4.5)}`],
    ["3. Finishing", String.raw`Cosine law first, then the sine law, then $180^\circ$. Every law is used the same way: unknown first, substitute, move the left denominator to the right numerator, calculate.`],
  ],
  tips: ["Included angle for SAS.", "Third angle first in ASA.", "Unrounded values.", "Check the angle sum.", "Right angle: no law needed."],
  examples: EXAMPLES,
  problems: PROBLEMS,
};
