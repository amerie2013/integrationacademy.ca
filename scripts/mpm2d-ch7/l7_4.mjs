// MPM2D 7.4 — Applications of the Sine & Cosine Laws (self-study format): distance across a lake, a roof truss,
// locating a fire from two towers, the width of a canyon, and the height of a kite — acute triangles
import { intro, section, keyIdea, widget, examples, practice, wrapUp, watchOut, q, num, fig, atri } from "./lib.mjs";
import { routine, routineBox, triSAS, triSSS, sinD, fx, hintSideCos, hintAngleCos, hintSideSine } from "./routine.mjs";
import { hardFor } from "./hard.mjs";

export const TITLE = "7.4 Applications of the Sine & Cosine Laws";

const S = String.raw;
const RT = routine("html");
const e1 = RT.sideCos({ x: "AB", X: "C", ax: 58, s1: "CA", v1: 320, s2: "CB", v2: 410, dp: 1 });
const e2a = RT.angleCos({ X: "C", x: "c", vx: 6, s1: "a", v1: 4, s2: "b", v2: 5 });
const e2b = RT.angleCos({ X: "B", x: "b", vx: 5, s1: "a", v1: 4, s2: "c", v2: 6 });
const e2c = RT.third({ X: "A", a1: e2a.v, a2: e2b.v, dp: 1 });
const e3F = RT.third({ X: "F", a1: 48, a2: 61 });
const e3A = RT.sideSine({ x: "AF", X: "B", ax: 61, k: "AB", K: "F", ak: 71, vk: 10 });
const e3B = RT.sideSine({ x: "BF", X: "A", ax: 48, k: "AB", K: "F", ak: 71, vk: 10 });
const e4C = RT.third({ X: "C", a1: 68, a2: 57 });
const e4 = RT.sideSine({ x: "AC", X: "B", ax: 57, k: "AB", K: "C", ak: 55, vk: 150 });
const e5K = RT.third({ X: "K", a1: 55, a2: 62 });
const e5 = RT.sideSine({ x: "PK", X: "Q", ax: 62, k: "PQ", K: "K", ak: 63, vk: 40 });
const p1 = RT.sideCos({ x: "a", X: "A", ax: 52, s1: "b", v1: 12, s2: "c", v2: 15 });
const p2F = RT.third({ X: "F", a1: 50, a2: 65 });
const p2 = RT.sideSine({ x: "BF", X: "A", ax: 50, k: "AB", K: "F", ak: 65, vk: 8 });
const p3 = RT.angleCos({ X: "C", x: "c", vx: 7, s1: "a", v1: 5, s2: "b", v2: 6 });
const p4C = RT.third({ X: "C", a1: 70, a2: 60 });
const p4 = RT.sideSine({ x: "AC", X: "B", ax: 60, k: "AB", K: "C", ak: 50, vk: 100 });
const p5 = RT.sideCos({ x: "c", X: "C", ax: 72, s1: "a", v1: 40, s2: "b", v2: 55, dp: 1 });
const T2 = triSSS(4, 5, 6);
export const blocks = () => [
  intro({
    icon: "🗺️",
    title: "Applications of the Sine & Cosine Laws",
    overview: S`Surveyors, navigators, builders and firefighters measure what they can reach — a baseline and some angles, or two distances and an angle — and use the sine and cosine laws to find what they can't. In this lesson you will turn each situation into an acute triangle, decide which law applies, and sometimes finish with a right-triangle ratio to find a height or a perpendicular width.`,
    goals: [
      "draw and label a triangle for a real situation;",
      "choose the sine law or the cosine law from the measurements;",
      "solve distance, angle and height problems;",
      "combine an oblique triangle with a right triangle when needed;",
      "state answers with sensible units and rounding.",
    ],
    curriculum: "T3 (solve problems, including those that arise from real-world applications, involving the measures of sides and angles in acute triangles)",
    prior: [
      [S`Which law for SAS?`, S`The cosine law.`],
      [S`Which law for AAS?`, S`The sine law.`],
      [S`Height of a triangle with side \(b\) at angle \(A\) to the base?`, S`\(b\sin A\).`],
    ],
    words: [
      ["Baseline", "a measured segment used to locate other points", ""],
      ["Triangulation", "locating a point from two angles at the ends of a baseline", ""],
      ["Truss", "a triangular frame that supports a roof or bridge", ""],
      ["Perpendicular distance", "the shortest distance from a point to a line", ""],
    ],
  }),

  section("📌 From words to a triangle", S`
  ${keyIdea(S`Sketch the situation, mark the measured sides and angles, and label the triangle \(A\), \(B\), \(C\) with opposite sides \(a\), \(b\), \(c\). Then: a side–angle pair → sine law; SAS or SSS → cosine law. If the question asks for a height or a width, drop a perpendicular and use \(\sin\) in the right triangle it makes.`)}
  ${fig({ w: 380, items: atri(62, 54, 200, { c: "baseline", A: "62°", B: "54°", names: ["A", "B", "C"], fill: "green", color: "green" }) }, "Triangulation: a baseline and the angles at its ends fix the position of C.")}`),

  section("📌 Explore", S`<p>Change the baseline and the two angles. The sine law gives each distance to the tree, and the perpendicular gives the width of the river.</p>`),

  widget("surveyLab", { init: [200, 62, 54] }),

  section("📌 Tips for applications", S`
  <p>Once the triangle is drawn and labelled, solve it with the same routine as always:</p>
  ${routineBox("both")}
  ${watchOut([
    "Draw the diagram first and check that every angle is less than 90°.",
    "Use the angle inside the triangle, not an angle measured from a different line.",
    "Find the third angle before using the sine law with two given angles.",
    "A height or perpendicular width needs one more right-triangle step.",
    "Keep full calculator values until the final answer.",
  ])}`),

  examples([
    ["Across a lake", S`From point \(C\), a surveyor measures \(CA=320\) m and \(CB=410\) m to the ends of a lake, with \(\angle ACB=58^\circ\). How long is the lake (\(AB\))?`,
      [S`Two sides and the angle between them (SAS): cosine law, with the unknown \(AB\) first.`, ...e1.steps],
      S`about \(${fx(e1.v, 0)}\) m`,
      fig({ w: 320, items: atri(180 - 58 - triSAS(320, 410, 58).B, triSAS(320, 410, 58).B, e1.v, { b: "320 m", a: "410 m", c: "AB = ?", C: "58°", names: ["A", "B", "C"] }) })],
    ["A roof truss", S`A triangular truss has sides \(4\) m, \(5\) m and \(6\) m. Find its angles.`,
      [S`SSS: cosine law. Label \(a=4\), \(b=5\), \(c=6\); largest angle first (\(\angle C\), opposite \(6\)).`, ...e2a.steps, S`<em>Next, \(\angle B\) (opposite \(5\)).</em>`, ...e2b.steps, ...e2c.steps],
      S`about \(${e2a.v}^\circ\), \(${e2b.v}^\circ\), \(${e2c.v}^\circ\)`,
      fig({ w: 320, items: atri(T2.A, T2.B, 6, { a: "4 m", b: "5 m", c: "6 m", A: "?", B: "?", C: "?", fill: "amber", color: "amber" }) })],
    ["Locating a fire", S`Two ranger towers \(A\) and \(B\) are \(10\) km apart. A fire \(F\) is seen at \(\angle FAB=48^\circ\) and \(\angle FBA=61^\circ\). How far is the fire from each tower?`,
      [...e3F.steps, S`<em>\(AF\) is opposite \(\angle B\); \(AB=10\) is opposite \(\angle F\).</em>`, ...e3A.steps, S`<em>\(BF\) is opposite \(\angle A\).</em>`, ...e3B.steps],
      S`\(${fx(e3A.v, 2)}\) km from \(A\), \(${fx(e3B.v, 2)}\) km from \(B\)`,
      fig({ w: 340, items: atri(48, 61, 10, { c: "10 km", b: "AF = ?", a: "BF = ?", A: "48°", B: "61°", names: ["A", "B", "F"], fill: "red", color: "red" }) })],
    ["Width of a canyon", S`On one rim, points \(A\) and \(B\) are \(150\) m apart. A rock \(C\) on the other rim makes \(\angle CAB=68^\circ\) and \(\angle CBA=57^\circ\). Find the width of the canyon (the perpendicular distance from \(C\) to \(AB\)).`,
      [...e4C.steps, S`<em>\(AC\) is opposite \(\angle B\).</em>`, ...e4.steps, S`Width: the perpendicular makes a right triangle with hypotenuse \(AC\), so \(w=AC\sin68^\circ=${e4.v}\sin68^\circ\approx${fx(e4.v * sinD(68), 1)}\).`],
      S`about \(${fx(e4.v * sinD(68), 0)}\) m`,
      fig({ w: 320, items: [...atri(68, 57, 150, { c: "150 m", b: "AC = ?", A: "68°", B: "57°", fill: "amber", color: "amber" }), { seg: [[e4.v * Math.cos((68 * Math.PI) / 180), 0], [e4.v * Math.cos((68 * Math.PI) / 180), e4.v * sinD(68)]], color: "red", dash: true }, { text: "w", at: [e4.v * Math.cos((68 * Math.PI) / 180) + 7, e4.v * sinD(68) / 2], color: "red", bold: true }] })],
    ["Height of a kite", S`Two people \(P\) and \(Q\), \(40\) m apart on opposite sides of a kite \(K\), see it at angles of elevation of \(55^\circ\) and \(62^\circ\). How high is the kite?`,
      [...e5K.steps, S`<em>\(PK\) is opposite \(\angle Q\).</em>`, ...e5.steps, S`Height: \(h=PK\sin55^\circ=${e5.v}\sin55^\circ\approx${fx(e5.v * sinD(55), 1)}\).`],
      S`about \(${fx(e5.v * sinD(55), 1)}\) m`,
      fig({ w: 340, items: atri(55, 62, 40, { c: "40 m", b: "PK = ?", A: "55°", B: "62°", names: ["P", "Q", "K (kite)"], fill: "amber", color: "amber" }) })],
  ]),

  practice([
    q("ships", S`Two ships leave port on courses \(52^\circ\) apart. One sails \(12\) km and the other \(15\) km. How far apart are they, to one decimal place (km)?`, num(12.1, 0.06),
      "SAS → cosine law. " + hintSideCos("a", "A", "b", "c"), [S`Label: \(A\) is the port, \(b=12\), \(c=15\), and \(a\) is the distance between the ships.`, ...p1.steps], S`\(12.1\) km`),
    q("towers", S`Two towers are \(8\) km apart. A fire is seen at \(50^\circ\) from tower \(A\) and \(65^\circ\) from tower \(B\) (angles to the line between the towers). How far is the fire from tower \(B\), to two decimal places (km)?`, num(6.76, 0.006),
      "Third angle first; BF is opposite ∠A. " + hintSideSine("BF", "A", "AB", "F"), [...p2F.steps, ...p2.steps], S`\(6.76\) km`),
    q("truss", S`A truss has sides \(5\), \(6\) and \(7\) m. Find its largest angle to one decimal place (degrees).`, num(78.5, 0.06),
      "Opposite 7. " + hintAngleCos("C", "c", "a", "b"), p3.steps, S`\(78.5^\circ\)`),
    q("river", S`Points \(A\) and \(B\) are \(100\) m apart on a riverbank. A tree \(C\) across the river makes \(\angle CAB=70^\circ\) and \(\angle CBA=60^\circ\). Find the width of the river to one decimal place (m).`, num(106.2, 0.06),
      "AC by the sine law, then width = AC sin 70°.", [...p4C.steps, ...p4.steps, S`Width: \(w=AC\sin70^\circ\approx${fx(p4.v * sinD(70), 1)}\).`], S`\(106.2\) m`),
    q("lot", S`A triangular lot has sides \(40\) m and \(55\) m with a \(72^\circ\) angle between them. Find the third side to one decimal place (m).`, num(57.1, 0.06),
      hintSideCos("c", "C", "a", "b"), [S`Label: \(a=40\), \(b=55\), \(\angle C=72^\circ\) between them, and \(c\) is the third side.`, ...p5.steps], S`\(57.1\) m`),
  ]),

  ...hardFor("7.4"),

  wrapUp({
    qas: [
      ["How do I start an application problem?", "Draw a diagram, mark what was measured, and label the triangle so each side is opposite its angle."],
      ["What is triangulation?", "Measuring a baseline and the two angles at its ends. The third angle follows, and the sine law gives the distances to the far point."],
      ["When do I need a right triangle as well?", "When the question asks for a height or a perpendicular distance: drop a perpendicular and use sin with the side you found."],
      ["How do I know the answer is reasonable?", "The longest side must be opposite the largest angle, and distances should fit the sketch."],
      ["Why are acute triangles enough here?", "In this course all triangles are acute; obtuse triangles and the ambiguous case are studied in Grade 11."],
    ],
    summary: [
      "Diagram → label → choose the law.",
      "Baseline + two angles: sine law (triangulation).",
      "Two sides + included angle, or three sides: cosine law.",
      "Heights and widths: one more right-triangle step.",
    ],
    next: "7.5 reviews the whole chapter.",
  }),
];
