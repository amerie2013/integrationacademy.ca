// MPM2D 7.2 — The Cosine Law (self-study format): development from an altitude and the Pythagorean theorem,
// SAS (third side), SSS (an angle), the largest angle, and a distance problem — acute triangles only
import { intro, section, keyIdea, widget, examples, practice, wrapUp, watchOut, q, num, fig, atri, polygon } from "./lib.mjs";
import { routine, routineBox, triSAS, triSSS, hintSideCos, hintAngleCos } from "./routine.mjs";
import { hardFor } from "./hard.mjs";

export const TITLE = "7.2 The Cosine Law";

const S = String.raw;
const RT = routine("html");
const e1 = RT.sideCos({ x: "a", X: "A", ax: 50, s1: "b", v1: 8, s2: "c", v2: 11 });
const e2 = RT.sideCos({ x: "c", X: "C", ax: 58, s1: "a", v1: 12, s2: "b", v2: 10 });
const e3 = RT.angleCos({ X: "A", x: "a", vx: 7, s1: "b", v1: 8, s2: "c", v2: 9 });
const e4 = RT.angleCos({ X: "C", x: "c", vx: 13, s1: "a", v1: 9, s2: "b", v2: 11 });
const e5 = RT.sideCos({ x: "a", X: "A", ax: 64, s1: "b", v1: 3.2, s2: "c", v2: 4.5 });
const p1 = RT.sideCos({ x: "a", X: "A", ax: 60, s1: "b", v1: 5, s2: "c", v2: 7 });
const p2 = RT.sideCos({ x: "c", X: "C", ax: 45, s1: "a", v1: 9, s2: "b", v2: 12 });
const p3 = RT.angleCos({ X: "A", x: "a", vx: 5, s1: "b", v1: 6, s2: "c", v2: 7 });
const p4 = RT.angleCos({ X: "C", x: "c", vx: 10, s1: "a", v1: 8, s2: "b", v2: 9 });
const p5 = RT.sideCos({ x: "a", X: "A", ax: 70, s1: "b", v1: 120, s2: "c", v2: 150, dp: 1 });
const T1 = triSAS(8, 11, 50), T2 = triSAS(12, 10, 58), T3 = triSSS(7, 8, 9), T4 = triSSS(9, 11, 13), T5 = triSAS(3.2, 4.5, 64);
export const blocks = () => [
  intro({
    icon: "📏",
    title: "The Cosine Law",
    overview: S`The sine law needs a side together with its opposite angle. When you know two sides and the angle between them (SAS), or all three sides (SSS), no such pair is available — and the <strong>cosine law</strong> takes over: \(a^2=b^2+c^2-2bc\cos A\). It comes from the Pythagorean theorem applied to the two right triangles made by an altitude. In this lesson you will follow that development and use the law to find a third side and to find angles.`,
    goals: [
      "follow the development of the cosine law from an altitude and the Pythagorean theorem;",
      "find the third side when two sides and the included angle are known (SAS);",
      "find an angle when three sides are known (SSS);",
      "explain how the cosine law relates to the Pythagorean theorem;",
      "solve problems using the cosine law.",
    ],
    curriculum: "T3 (explore the development of the cosine law within acute triangles; solve problems involving acute triangles using the cosine law)",
    prior: [
      [S`\(8^2+11^2-2(8)(11)\cos50^\circ\approx\)?`, S`\(\approx71.9\).`],
      [S`If \(\cos A=0.5\), \(A=\)?`, S`\(60^\circ\).`],
      [S`State the Pythagorean theorem.`, S`\(c^2=a^2+b^2\) in a right triangle.`],
    ],
    words: [
      ["Included angle", "the angle between two given sides", "\\(\\angle A\\) is between \\(b\\) and \\(c\\)"],
      ["SAS", "two sides and the included angle", ""],
      ["SSS", "three sides", ""],
      ["Cosine law", "\\(a^2=b^2+c^2-2bc\\cos A\\)", ""],
    ],
  }),

  section("📌 Developing the law", S`
  ${fig({ w: 380, items: [...polygon([[0, 0], [10, 0], [4, 6.93]], { names: ["A", "B", "C"], sides: ["", "a", "b"], angles: [[0, "A"]] }), { seg: [[4, 0], [4, 6.93]], color: "red", dash: true }, { text: "h", at: [4.5, 3.2], color: "red", bold: true }, { text: "x", at: [2, -0.7], color: "green", bold: true }, { text: "c − x", at: [7, -0.7], color: "green", bold: true }] }, "The altitude from C meets AB, splitting c into x and c − x.")}
  <ol style="line-height:2">
    <li>Left right triangle: \(h^2=b^2-x^2\), and \(\cos A=\frac xb\), so \(x=b\cos A\).</li>
    <li>Right right triangle: \(a^2=h^2+(c-x)^2=b^2-x^2+c^2-2cx+x^2=b^2+c^2-2cx\).</li>
    <li>Replace \(x\): \(a^2=b^2+c^2-2bc\cos A\).</li>
  </ol>
  ${keyIdea(S`Cosine law: \(a^2=b^2+c^2-2bc\cos A\) (and similarly \(b^2=a^2+c^2-2ac\cos B\), \(c^2=a^2+b^2-2ab\cos C\)). For SAS it gives the third side directly. For SSS rearrange: \(\cos A=\dfrac{b^2+c^2-a^2}{2bc}\). When \(A=90^\circ\), \(\cos A=0\) and it becomes the Pythagorean theorem.`)}`),

  section("📌 Explore", S`<p>Change \(b\), \(c\) and \(\angle A\). Follow the three steps, and set \(\angle A=90^\circ\) to see the Pythagorean theorem appear.</p>`),

  widget("cosineDerive", { init: [8, 10, 60] }),

  section("📌 The routine — the same steps every time", S`
  ${routineBox("cosine")}
  ${watchOut([
    "Write the unknown first: a² = … to find a side, cos A = … to find an angle.",
    "The angle in the formula must be the one between the two sides you use.",
    "Work out 2bc cos A as one product before subtracting — don't subtract 2bc first.",
    "Take the square root at the end to get the side, not its square.",
    "For SSS, find the largest angle first (opposite the longest side); every cos value should be positive in an acute triangle.",
  ])}`),

  examples([
    ["SAS: the third side", S`In acute \(\triangle ABC\), \(b=8\), \(c=11\) and \(\angle A=50^\circ\). Find \(a\).`,
      e1.steps, S`\(a\approx${e1.v.toFixed(1)}\)`,
      fig({ w: 320, items: atri(50, T1.B, 11, { b: "b = 8", c: "c = 11", a: "a = ?", A: "50°" }) })],
    ["SAS with a different angle", S`In acute \(\triangle ABC\), \(a=12\), \(b=10\) and \(\angle C=58^\circ\). Find \(c\).`,
      [S`The known angle \(\angle C\) is between \(a\) and \(b\), so the unknown side is \(c\).`, ...e2.steps], S`\(c\approx${e2.v.toFixed(1)}\)`,
      fig({ w: 320, items: atri(180 - 58 - triSAS(10, 12, 58).B, triSAS(10, 12, 58).B, e2.v, { a: "a = 12", b: "b = 10", c: "c = ?", C: "58°" }) })],
    ["SSS: an angle", S`An acute triangle has sides \(a=7\), \(b=8\) and \(c=9\). Find \(\angle A\).`,
      e3.steps, S`\(\angle A\approx${e3.v}^\circ\)`,
      fig({ w: 320, items: atri(T3.A, T3.B, 9, { a: "7", b: "8", c: "9", A: "?" }) })],
    ["The largest angle", S`A triangle has sides \(9\), \(11\) and \(13\). Find its largest angle and confirm the triangle is acute.`,
      [S`The largest angle is opposite the longest side: label \(c=13\), \(a=9\), \(b=11\); find \(\angle C\).`, ...e4.steps, S`\(${e4.v}^\circ\lt90^\circ\): the largest angle is acute, so all three are ✓.`],
      S`about \(${e4.v}^\circ\); acute`,
      fig({ w: 320, items: atri(T4.A, T4.B, 13, { a: "9", b: "11", c: "13", C: "?" }) })],
    ["Distance between hikers", S`Two hikers leave a trailhead along straight paths that are \(64^\circ\) apart. One walks \(3.2\) km and the other \(4.5\) km. How far apart are they?`,
      [S`Label: \(A\) is the trailhead, \(b=3.2\), \(c=4.5\), and \(a\) is the distance between the hikers (opposite \(\angle A\)).`, ...e5.steps],
      S`about \(${e5.v.toFixed(1)}\) km`,
      fig({ w: 320, items: atri(64, T5.B, 4.5, { c: "4.5 km", b: "3.2 km", a: "a = ?", A: "64°", names: ["A (trailhead)", "", ""], fill: "green", color: "green" }) })],
  ]),

  practice([
    q("SAS", S`In acute \(\triangle ABC\), \(b=5\), \(c=7\) and \(\angle A=60^\circ\). Find \(a\) to one decimal place.`, num(6.2, 0.06),
      hintSideCos("a", "A", "b", "c"), p1.steps, S`\(6.2\)`),
    q("SAS", S`In acute \(\triangle ABC\), \(a=9\), \(b=12\) and \(\angle C=45^\circ\). Find \(c\) to one decimal place.`, num(8.5, 0.06),
      hintSideCos("c", "C", "a", "b"), p2.steps, S`\(8.5\)`),
    q("SSS", S`A triangle has sides \(5\), \(6\) and \(7\). Find the angle opposite \(5\) to one decimal place.`, num(44.4, 0.06),
      hintAngleCos("A", "a", "b", "c") + " Here a = 5.", p3.steps, S`\(44.4^\circ\)`),
    q("largest angle", S`A triangle has sides \(8\), \(9\) and \(10\). Find its largest angle to one decimal place.`, num(71.8, 0.06),
      "Opposite the side 10. " + hintAngleCos("C", "c", "a", "b"), p4.steps, S`\(71.8^\circ\)`),
    q("park", S`Two straight paths meet at \(70^\circ\). Their far ends are \(120\) m and \(150\) m from the corner. How far apart are the ends, to the nearest metre?`, num(157, 0.6),
      "SAS. " + hintSideCos("a", "A", "b", "c"), p5.steps, S`\(157\) m`),
  ]),

  ...hardFor("7.2"),

  wrapUp({
    qas: [
      ["Where does the cosine law come from?", "An altitude makes two right triangles. Writing h² from each with the Pythagorean theorem and using x = b cos A gives a² = b² + c² − 2bc cos A."],
      ["When do I use the cosine law?", "When no side is known together with its opposite angle: two sides and the included angle (SAS), or three sides (SSS)."],
      ["How is it related to the Pythagorean theorem?", "It is the Pythagorean theorem plus a correction, −2bc cos A. At A = 90°, cos A = 0 and the correction disappears."],
      ["Why find the largest angle first in SSS?", "It tells you whether the triangle is acute; after that, the sine law can find the others safely."],
      ["What is the most common mistake?", "Subtracting 2bc before multiplying by cos A. Compute 2bc cos A as one number first."],
    ],
    summary: [
      "a² = b² + c² − 2bc cos A (Pythagoras + an altitude).",
      "SAS: find the third side.",
      "SSS: cos A = (b² + c² − a²)/(2bc).",
      "At 90° it becomes the Pythagorean theorem.",
    ],
    next: "7.3 decides which law to use from the information given.",
  }),
];
