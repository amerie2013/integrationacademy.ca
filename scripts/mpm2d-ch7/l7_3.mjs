// MPM2D 7.3 — Choosing the Right Law (self-study format): right triangle vs sine law vs cosine law from the given
// parts (AAS/ASA, SAS, SSS, SSA in acute triangles), and solving a whole triangle with both laws
import { intro, section, keyIdea, widget, examples, practice, wrapUp, watchOut, table, q, num, choice, fig, atri, rt } from "./lib.mjs";
import { routine, routineBox, triSAS, triSSS, hintSideCos, hintAngleCos, hintSideSine, hintAngleSine } from "./routine.mjs";
import { hardFor } from "./hard.mjs";

export const TITLE = "7.3 Choosing the Right Law";

const S = String.raw;
const RT = routine("html");
const e1 = RT.sideSine({ x: "a", X: "A", ax: 72, k: "c", K: "C", ak: 46, vk: 10 });
const e2a = RT.sideCos({ x: "a", X: "A", ax: 55, s1: "b", v1: 9, s2: "c", v2: 12 });
const e2B = RT.angleSine({ X: "B", x: "b", vx: 9, K: "A", k: "a", ak: 55, vk: e2a.v });
const e2C = RT.third({ X: "C", a1: 55, a2: e2B.v, dp: 1 });
const e3 = RT.angleCos({ X: "C", x: "c", vx: 8, s1: "a", v1: 6, s2: "b", v2: 7 });
const e5B = RT.angleSine({ X: "B", x: "b", vx: 10, K: "A", k: "a", ak: 64, vk: 12 });
const e5C = RT.third({ X: "C", a1: 64, a2: e5B.v, dp: 1 });
const p2 = RT.sideCos({ x: "a", X: "A", ax: 48, s1: "b", v1: 7, s2: "c", v2: 9 });
const p3 = RT.angleCos({ X: "A", x: "a", vx: 11, s1: "b", v1: 12, s2: "c", v2: 13 });
const p4 = RT.sideSine({ x: "b", X: "B", ax: 60, k: "a", K: "A", ak: 40, vk: 8 });
const p5 = RT.angleSine({ X: "B", x: "b", vx: 12, K: "A", k: "a", ak: 70, vk: 15 });
const T2 = triSAS(9, 12, 55), T3 = triSSS(6, 7, 8);
export const blocks = () => [
  intro({
    icon: "🧭",
    title: "Choosing the Right Law",
    overview: S`You now have three tools for triangles: the primary ratios (right triangles only), the sine law and the cosine law. The information you are given decides which one works. In this lesson you will classify the given parts (AAS, ASA, SAS, SSS, or two sides with an angle opposite one of them), pick the law, and solve whole acute triangles — often using the cosine law first and the sine law to finish.`,
    goals: [
      "decide whether a triangle can be solved with the primary ratios;",
      "recognise AAS, ASA, SAS, SSS and SSA information;",
      "choose the sine law or the cosine law for each case;",
      "solve a whole acute triangle using both laws;",
      "check a solution using angle sums and side order.",
    ],
    curriculum: "T3 (solve problems involving acute triangles, using the sine law and the cosine law)",
    prior: [
      [S`Sine law?`, S`\(\frac a{\sin A}=\frac b{\sin B}=\frac c{\sin C}\).`],
      [S`Cosine law?`, S`\(a^2=b^2+c^2-2bc\cos A\).`],
      [S`What makes an angle “included”?`, S`It lies between the two given sides.`],
    ],
    words: [
      ["AAS / ASA", "two angles and a side", ""],
      ["SAS", "two sides and the included angle", ""],
      ["SSS", "three sides", ""],
      ["SSA", "two sides and an angle opposite one of them", ""],
    ],
  }),

  section("📌 The decision guide", S`
  ${table(["Given", "Tool", "First step"], [
    ["a right angle", "SOH CAH TOA, Pythagoras", "primary ratio"],
    ["AAS or ASA", "sine law", "third angle = 180° − the other two"],
    ["SSA (acute triangle)", "sine law", "angle opposite the second known side"],
    ["SAS", "cosine law", "third side"],
    ["SSS", "cosine law", "largest angle"],
  ])}
  ${keyIdea(S`Ask: <strong>do I know a side and its opposite angle?</strong> If yes, use the sine law. If no (SAS or SSS), use the cosine law first — it will create a side–angle pair, and the sine law can finish the job.`)}`),

  section("📌 Explore", S`<p>Pick each type of information. The given parts light up in red and the explorer names the law and the first step.</p>`),

  widget("lawChooser", { init: "aas" }),

  section("📌 Finishing a triangle", S`
  <p>Whichever law you choose, the steps are the same every time:</p>
  ${routineBox("both")}
  ${watchOut([
    "A triangle with a right angle doesn't need either law.",
    "SAS means the angle is between the two sides; if it isn't, the case is SSA.",
    "After the cosine law, find the smaller remaining angle with the sine law, then subtract from 180°.",
    "Use unrounded values in later steps.",
    "Check: largest side opposite the largest angle; angles add to 180°.",
  ])}`),

  examples([
    ["Two angles and a side", S`In acute \(\triangle ABC\), \(\angle A=72^\circ\), \(\angle C=46^\circ\) and \(c=10\). Which law? Find \(a\).`,
      [S`\(c\) and \(\angle C\) are a known side–angle pair: sine law.`, ...e1.steps],
      S`sine law; \(a\approx${e1.v.toFixed(1)}\)`,
      fig({ w: 320, items: atri(72, 62, 10, { c: "c = 10", a: "a = ?", A: "72°", C: "46°" }) })],
    ["Two sides and the included angle", S`In acute \(\triangle ABC\), \(b=9\), \(c=12\) and \(\angle A=55^\circ\). Solve the triangle.`,
      [S`SAS — no known pair: cosine law first.`, ...e2a.steps, S`Now \(a\) and \(\angle A\) are a pair: the sine law for \(\angle B\) (opposite the shorter side \(b\)).`, ...e2B.steps, ...e2C.steps],
      S`\(a\approx${e2a.v.toFixed(1)}\), \(\angle B\approx${e2B.v}^\circ\), \(\angle C\approx${e2C.v}^\circ\)`,
      fig({ w: 320, items: atri(55, T2.B, 12, { b: "b = 9", c: "c = 12", a: "a = ?", A: "55°" }) })],
    ["Three sides", S`A triangle has sides \(6\), \(7\) and \(8\). Which law? Find its largest angle.`,
      [S`SSS — no known angle: cosine law. Label \(c=8\) (longest), \(a=6\), \(b=7\); the largest angle is \(\angle C\).`, ...e3.steps],
      S`cosine law; about \(${e3.v}^\circ\)`,
      fig({ w: 320, items: atri(T3.A, T3.B, 8, { a: "6", b: "7", c: "8", C: "?" }) })],
    ["A right triangle", S`A right triangle has hypotenuse \(10\) and an acute angle of \(35^\circ\). Find the side opposite that angle.`,
      [S`A right angle: no law needed — use a primary ratio.`, S`The unknown first: \(\sin35^\circ=\dfrac{x}{10}\).`, S`Move \(10\) to the other side: \(x=10\sin35^\circ\approx5.74\).`],
      S`about \(5.7\)`,
      fig({ w: 300, items: rt(10 * Math.cos((35 * Math.PI) / 180), 10 * Math.sin((35 * Math.PI) / 180), { hyp: "10", opp: "x", theta: "35°" }) })],
    ["Two sides and an opposite angle", S`In acute \(\triangle ABC\), \(a=12\), \(\angle A=64^\circ\) and \(b=10\). Find \(\angle B\) and \(\angle C\).`,
      [S`\(a\) and \(\angle A\) are a known pair: sine law.`, ...e5B.steps, ...e5C.steps],
      S`\(\angle B\approx${e5B.v}^\circ\), \(\angle C\approx${e5C.v}^\circ\)`,
      fig({ w: 320, items: atri(64, e5B.v, 12 * Math.sin((e5C.v * Math.PI) / 180) / Math.sin((64 * Math.PI) / 180), { a: "a = 12", b: "b = 10", A: "64°", B: "?" }) })],
  ]),

  practice([
    q("which law", "You know all three sides of a triangle and want an angle. Which tool?", choice(["the cosine law", "the sine law", "SOH CAH TOA", "the Pythagorean theorem"], 0),
      "No side–angle pair.", ["SSS → cosine law."], "cosine law"),
    q("SAS", S`In acute \(\triangle ABC\), \(b=7\), \(c=9\) and \(\angle A=48^\circ\). Find \(a\) to one decimal place.`, num(6.8, 0.06),
      "SAS → cosine law. " + hintSideCos("a", "A", "b", "c"), p2.steps, S`\(6.8\)`),
    q("SSS", S`A triangle has sides \(11\), \(12\) and \(13\). Find its smallest angle to one decimal place.`, num(52.0, 0.06),
      "Opposite the side 11. " + hintAngleCos("A", "a", "b", "c"), p3.steps, S`\(52.0^\circ\)`),
    q("AAS", S`In acute \(\triangle ABC\), \(\angle A=40^\circ\), \(\angle B=60^\circ\) and \(a=8\). Find \(b\) to one decimal place.`, num(10.8, 0.06),
      "Sine law. " + hintSideSine("b", "B", "a", "A"), p4.steps, S`\(10.8\)`),
    q("SSA", S`In acute \(\triangle ABC\), \(a=15\), \(\angle A=70^\circ\) and \(b=12\). Find \(\angle B\) to one decimal place.`, num(48.7, 0.06),
      "Sine law. " + hintAngleSine("B", "b", "A", "a"), p5.steps, S`\(48.7^\circ\)`),
  ]),

  ...hardFor("7.3"),

  wrapUp({
    qas: [
      ["What is the quickest way to choose?", "Look for a known side with its opposite angle. If there is one, use the sine law; if not, use the cosine law first."],
      ["Why use the cosine law first in SAS?", "No side is paired with its opposite angle. The cosine law finds the third side, which pairs with the given angle."],
      ["Why find the largest angle first with SSS?", "It shows whether the triangle is acute; the remaining angles can then be found safely with the sine law or the cosine law."],
      ["Can I always use the cosine law instead?", "For SAS and SSS yes. For AAS you need the sine law, because the cosine law needs at least two sides."],
      ["What if there is a right angle?", "Use the primary ratios and the Pythagorean theorem — they are simpler, and both laws reduce to them anyway."],
    ],
    summary: [
      "Right angle: SOH CAH TOA.",
      "Side–angle pair (AAS, ASA, SSA): sine law.",
      "SAS, SSS: cosine law first.",
      "Finish with the sine law and 180°.",
    ],
    next: "7.4 applies both laws to real measurement problems.",
  }),
];
