// MPM2D 7.5 — Chapter 7 Review (NEW lesson, placed after 7.4)
import { intro, section, keyIdea, widget, examples, practice, wrapUp, table, q, num, choice, fig, atri, polygon } from "./lib.mjs";
import { routine, routineBox, triSAS, triSSS, sinD, fx, hintSideCos, hintAngleCos, hintSideSine, hintAngleSine } from "./routine.mjs";
import { hardFor } from "./hard.mjs";

export const TITLE = "7.5 Chapter 7 Review";
export const NEW = { id: "2d1e7c1a-0a17-4d1e-9c17-d1a9f0000705", position: 46 };

const S = String.raw;
const RT = routine("html");
const e1C = RT.angleCos({ X: "C", x: "c", vx: 11, s1: "a", v1: 9, s2: "b", v2: 10 });
const e1A = RT.angleCos({ X: "A", x: "a", vx: 9, s1: "b", v1: 10, s2: "c", v2: 11 });
const e1B = RT.third({ X: "B", a1: e1C.v, a2: e1A.v, dp: 1 });
const e2a = RT.sideCos({ x: "a", X: "A", ax: 52, s1: "b", v1: 6, s2: "c", v2: 8 });
const e2B = RT.angleSine({ X: "B", x: "b", vx: 6, K: "A", k: "a", ak: 52, vk: e2a.v });
const e3 = RT.sideCos({ x: "d", X: "B", ax: 65, s1: "a", v1: 8, s2: "c", v2: 12 });
const e4d = RT.sideCos({ x: "SE", X: "T", ax: 75, s1: "ST", v1: 150, s2: "TE", v2: 200, dp: 1 });
const e4S = RT.angleSine({ X: "S", x: "TE", vx: 200, K: "T", k: "SE", ak: 75, vk: e4d.v });
const e5T = RT.third({ X: "T", a1: 41, a2: 53 });
const e5 = RT.sideSine({ x: "PT", X: "Q", ax: 53, k: "PQ", K: "T", ak: 86, vk: 120 });
const m1 = RT.sideCos({ x: "c", X: "C", ax: 40, s1: "a", v1: 8, s2: "b", v2: 10 });
const m2 = RT.angleCos({ X: "C", x: "c", vx: 10, s1: "a", v1: 7, s2: "b", v2: 8 });
const m3 = RT.sideSine({ x: "b", X: "B", ax: 70, k: "a", K: "A", ak: 55, vk: 9 });
const m4 = RT.angleSine({ X: "B", x: "b", vx: 9, K: "A", k: "a", ak: 66, vk: 11 });
const m5 = RT.sideCos({ x: "a", X: "A", ax: 40, s1: "b", v1: 8, s2: "c", v2: 10 });
const T1 = triSSS(9, 10, 11), T2 = triSAS(6, 8, 52), T4 = triSAS(150, 200, 75);
export const blocks = () => [
  intro({
    icon: "🧩",
    title: "Chapter 7 Review — Acute Triangles",
    overview: S`This page pulls the chapter together before the test: each lesson's key idea on one screen, practice choosing the law, multi-step problems, mixed practice and a readiness checklist. Work through it after 7.1–7.4 and return to any lesson where you get stuck.`,
    goals: [
      "recall how each law is developed and when it is used;",
      "choose the right tool for a triangle;",
      "solve multi-step problems with acute triangles;",
      "check your readiness for the chapter test.",
    ],
    curriculum: "T3 (whole chapter)",
    prior: [
      [S`Sine law?`, S`\(\frac a{\sin A}=\frac b{\sin B}=\frac c{\sin C}\).`],
      [S`Cosine law for an angle?`, S`\(\cos A=\frac{b^2+c^2-a^2}{2bc}\).`],
      [S`Which law for SAS?`, S`The cosine law.`],
    ],
    words: [
      ["Sine law", "uses a side–angle pair", ""],
      ["Cosine law", "SAS or SSS", ""],
      ["Altitude", "used to develop both laws", ""],
      ["Triangulation", "baseline + two angles", ""],
    ],
  }),

  section("📌 The chapter on one page", table(["Lesson", "Key idea", "Example", "Watch out"], [
    ["7.1 Sine law", "altitude: \\(b\\sin A=a\\sin B\\)", "\\(\\frac{b}{\\sin B}=\\frac{a}{\\sin A}\\Rightarrow b=\\frac{a\\sin B}{\\sin A}\\)", "pair sides with opposite angles"],
    ["7.2 Cosine law", "Pythagoras twice with an altitude", "\\(a^2=b^2+c^2-2bc\\cos A\\)", "multiply 2bc cos A first"],
    ["7.3 Choosing", "pair known → sine; SAS/SSS → cosine", "SAS: cosine, then sine", "SAS needs the included angle"],
    ["7.4 Applications", "sketch, label, choose", "triangulation", "perpendicular for heights"],
  ])),

  section("📌 Which law?", keyIdea(S`<strong>Right angle?</strong> SOH CAH TOA. <strong>A side and its opposite angle known?</strong> Sine law. <strong>Two sides and the angle between them, or three sides?</strong> Cosine law — then finish with the sine law.`) + S`<p>And every time, the same steps — unknown first, substitute, move the left denominator to the right numerator, calculate:</p>${routineBox("both")}`),

  practice([
    q("law", S`Given \(\angle A\), \(\angle B\) and side \(a\). Which law finds \(b\)?`, choice(["the sine law", "the cosine law", "SOH CAH TOA", "neither"], 0),
      "a and A are a pair.", ["AAS → sine law."], "sine law"),
    q("law", S`Given sides \(b\), \(c\) and the included \(\angle A\). Which law finds \(a\)?`, choice(["the cosine law", "the sine law", "SOH CAH TOA", "neither"], 0),
      "No pair.", ["SAS → cosine law."], "cosine law"),
    q("law", "Given three sides. Which law finds an angle?", choice(["the cosine law", "the sine law", "tan⁻¹", "none"], 0),
      "SSS.", ["Cosine law."], "cosine law"),
    q("law", S`Given sides \(a\), \(b\) and \(\angle A\) (opposite \(a\)) in an acute triangle. Which law finds \(\angle B\)?`, choice(["the sine law", "the cosine law", "cos⁻¹ only", "Pythagoras"], 0),
      "a and A are a pair.", ["SSA → sine law."], "sine law"),
    q("law", "Given a right triangle with one side and one acute angle. What is simplest?", choice(["a primary ratio", "the cosine law", "the sine law", "SSS"], 0),
      "Right angle.", ["SOH CAH TOA."], "primary ratio"),
  ]),

  examples([
    ["Solve with SSS", S`Solve the triangle with sides \(9\), \(10\) and \(11\).`,
      [S`SSS: cosine law. Label \(a=9\), \(b=10\), \(c=11\); largest angle first.`, ...e1C.steps, S`<em>Next, \(\angle A\) (opposite \(9\)).</em>`, ...e1A.steps, ...e1B.steps],
      S`\(\angle A\approx${e1A.v}^\circ\), \(\angle B\approx${e1B.v}^\circ\), \(\angle C\approx${e1C.v}^\circ\)`,
      fig({ w: 320, items: atri(T1.A, T1.B, 11, { c: "11", a: "9", b: "10", A: "?", B: "?", C: "?" }) })],
    ["SAS then sine", S`In acute \(\triangle ABC\), \(b=6\), \(c=8\) and \(\angle A=52^\circ\). Find \(a\) and \(\angle B\).`,
      [S`SAS: cosine law first.`, ...e2a.steps, S`Now \(a\) and \(\angle A\) are a pair: sine law for \(\angle B\).`, ...e2B.steps],
      S`\(a\approx${e2a.v.toFixed(1)}\), \(\angle B\approx${e2B.v}^\circ\)`,
      fig({ w: 320, items: atri(52, T2.B, 8, { b: "b = 6", c: "c = 8", a: "a = ?", A: "52°", B: "?" }) })],
    ["A parallelogram", S`A parallelogram has sides \(8\) cm and \(12\) cm with a \(65^\circ\) angle between them. Find the shorter diagonal.`,
      [S`The shorter diagonal \(d\) is opposite the \(65^\circ\) angle: a triangle with sides \(a=8\), \(c=12\) and \(\angle B=65^\circ\) between them.`, ...e3.steps],
      S`about \(${e3.v.toFixed(1)}\) cm`,
      fig({ w: 340, items: [...polygon([[0, 0], [12, 0], [15.38, 7.25], [3.38, 7.25]], { sides: ["12", "8", "", "8"] }), { seg: [[12, 0], [3.38, 7.25]], color: "red", dash: true }, { text: "d = ?", at: [8.6, 4.4], color: "red", bold: true }, { arc: [[12, 0], [0, 0], [3.38, 7.25]], label: "65°", color: "amber" }] })],
    ["A flight", S`A plane flies \(150\) km from \(S\) to \(T\), turns, and flies \(200\) km to \(E\); the angle between the two legs at the turn is \(75^\circ\). How far is it from the start, and at what angle to its first leg must it fly back?`,
      [S`<em>Distance \(SE\): SAS → cosine law.</em>`, ...e4d.steps, S`<em>Angle at \(S\) (opposite \(TE=200\)): now \(SE\) and \(\angle T\) are a pair → sine law.</em>`, ...e4S.steps],
      S`about \(${fx(e4d.v, 1)}\) km; about \(${fx(e4S.v, 0)}^\circ\) to the first leg`,
      fig({ w: 320, items: atri(e4S.v, 75, 150, { c: "150 km", a: "200 km", b: "SE = ?", B: "75°", A: "?", names: ["S", "T", "E"], fill: "green", color: "green" }) })],
    ["Sightings from both sides", S`Two observers \(P\) and \(Q\), \(120\) m apart on opposite sides of a hill, see its top \(T\) at angles of elevation of \(41^\circ\) and \(53^\circ\). Find the height of the hill.`,
      [...e5T.steps, S`<em>\(PT\) is opposite \(\angle Q\).</em>`, ...e5.steps, S`Height: \(h=PT\sin41^\circ=${e5.v}\sin41^\circ\approx${fx(e5.v * sinD(41), 1)}\).`],
      S`about \(${fx(e5.v * sinD(41), 1)}\) m`,
      fig({ w: 340, items: atri(41, 53, 120, { c: "120 m", b: "PT = ?", A: "41°", B: "53°", names: ["P", "Q", "T"], fill: "amber", color: "amber" }) })],
  ]),

  section("📌 Mixed review", S`<p>Each question uses one lesson's skill — decide which first.</p>`),

  practice([
    q("SAS", S`In acute \(\triangle ABC\), \(a=8\), \(b=10\) and \(\angle C=40^\circ\). Find \(c\) to one decimal place.`, num(6.4, 0.06),
      hintSideCos("c", "C", "a", "b"), m1.steps, S`\(6.4\)`),
    q("SSS", S`A triangle has sides \(7\), \(8\) and \(10\). Find its largest angle to one decimal place.`, num(83.3, 0.06),
      "Opposite 10. " + hintAngleCos("C", "c", "a", "b"), m2.steps, S`\(83.3^\circ\)`),
    q("AAS", S`In acute \(\triangle ABC\), \(\angle A=55^\circ\), \(\angle B=70^\circ\) and \(a=9\). Find \(b\) to one decimal place.`, num(10.3, 0.06),
      hintSideSine("b", "B", "a", "A"), m3.steps, S`\(10.3\)`),
    q("SSA", S`In acute \(\triangle ABC\), \(a=11\), \(\angle A=66^\circ\) and \(b=9\). Find \(\angle B\) to one decimal place.`, num(48.4, 0.06),
      hintAngleSine("B", "b", "A", "a"), m4.steps, S`\(48.4^\circ\)`),
    q("ships", S`Two boats leave a dock on paths \(40^\circ\) apart and travel \(8\) km and \(10\) km. How far apart are they, to one decimal place (km)?`, num(6.4, 0.06),
      "SAS. " + hintSideCos("a", "A", "b", "c"), [S`Label: \(A\) is the dock, \(b=8\), \(c=10\), and \(a\) is the distance between the boats.`, ...m5.steps], S`\(6.4\) km`),
  ]),

  ...hardFor("7.5"),

  section("📌 Am I ready for the test?", S`<ul style="list-style:none;padding-left:0;">
    ${[
      ["7.1", "I can explain how the sine law comes from an altitude and use it to find sides and angles."],
      ["7.2", "I can explain how the cosine law comes from the Pythagorean theorem and use it for SAS and SSS."],
      ["7.3", "I can choose the right tool from the given information and solve a whole triangle."],
      ["7.4", "I can solve real problems with acute triangles, including heights and widths."],
    ].map(([c, t]) => `<li style="margin:6px 0;"><label><input type="checkbox"> <strong>${c}</strong> — ${t}</label></li>`).join("")}
  </ul>`),

  widget("lawChooser", { init: "sas" }),

  wrapUp({
    qas: [
      ["How should I study for this test?", "Do the mixed review without notes. For each mistake, return to that lesson's explorer and practice set, then try the Level 3 worksheet problems for your two weakest lessons."],
      ["What are the most common mistakes?", "Pairing a side with the wrong angle, subtracting 2bc before multiplying by cos A, forgetting to take the square root, and rounding too early."],
      ["Do I need to know where the laws come from?", "Yes — be ready to explain how an altitude gives the sine law and how the Pythagorean theorem gives the cosine law."],
      ["How much work should I show?", "A labelled diagram, the law written with the values substituted, the answer with units, and a check."],
      ["What comes next?", "Grade 11 extends both laws to obtuse triangles and the ambiguous case, and to trigonometric functions."],
    ],
    summary: [
      "Sine law: side–angle pair (from an altitude).",
      "Cosine law: SAS or SSS (from Pythagoras).",
      "Right triangle: SOH CAH TOA.",
      "Sketch, label, choose, check.",
    ],
    next: "Write the Chapter 7 test — the last chapter of MPM2D.",
  }),
];
