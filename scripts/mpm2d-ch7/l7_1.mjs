// MPM2D 7.1 — The Sine Law (self-study format): development from an altitude, AAS and ASA (find a side),
// finding an angle in an acute triangle, solving a triangle, and a surveying problem
import { intro, section, keyIdea, widget, examples, practice, wrapUp, watchOut, q, num, fig, atri } from "./lib.mjs";
import { routine, hintSideSine, hintAngleSine, sinD } from "./routine.mjs";
import { hardFor } from "./hard.mjs";

export const TITLE = "7.1 The Sine Law";

const S = String.raw;
const RT = routine("html");
// worked examples, all in the same routine
const e1 = RT.sideSine({ x: "b", X: "B", ax: 67, k: "a", K: "A", ak: 48, vk: 12 });
const e2C = RT.third({ X: "C", a1: 52, a2: 71 });
const e2a = RT.sideSine({ x: "a", X: "A", ax: 52, k: "c", K: "C", ak: 57, vk: 15 });
const e2b = RT.sideSine({ x: "b", X: "B", ax: 71, k: "c", K: "C", ak: 57, vk: 15 });
const e3A = RT.angleSine({ X: "A", x: "a", vx: 9, K: "B", k: "b", ak: 72, vk: 11 });
const e3C = RT.third({ X: "C", a1: 72, a2: e3A.v, dp: 1 });
const e4R = RT.third({ X: "R", a1: 55, a2: 60 });
const e4q = RT.sideSine({ x: "q", X: "Q", ax: 60, k: "p", K: "P", ak: 55, vk: 20 });
const e4r = RT.sideSine({ x: "r", X: "R", ax: 65, k: "p", K: "P", ak: 55, vk: 20 });
const e5C = RT.third({ X: "C", a1: 62, a2: 54 });
const e5 = RT.sideSine({ x: "AC", X: "B", ax: 54, k: "AB", K: "C", ak: 64, vk: 200 });
// practice
const p1 = RT.sideSine({ x: "b", X: "B", ax: 75, k: "a", K: "A", ak: 40, vk: 10 });
const p2 = RT.sideSine({ x: "b", X: "B", ax: 50, k: "a", K: "A", ak: 70, vk: 14 });
const p3 = RT.angleSine({ X: "A", x: "a", vx: 8, K: "B", k: "b", ak: 80, vk: 10 });
const p4C = RT.third({ X: "C", a1: 50, a2: 62 });
const p4 = RT.sideSine({ x: "a", X: "A", ax: 50, k: "c", K: "C", ak: 68, vk: 20 });
export const blocks = () => [
  intro({
    icon: "📐",
    title: "The Sine Law",
    overview: S`The primary ratios only work in right triangles. To solve an acute triangle that has no right angle, draw an altitude: it splits the triangle into two right triangles, and writing the altitude two ways produces the <strong>sine law</strong>, \(\dfrac{a}{\sin A}=\dfrac{b}{\sin B}=\dfrac{c}{\sin C}\). In this lesson you will follow that development, then use the law to find sides and angles of acute triangles and solve a measurement problem.`,
    goals: [
      "follow the development of the sine law from an altitude;",
      "label an acute triangle with sides opposite their angles;",
      "find a side when two angles and a side are known (AAS, ASA);",
      "find an angle when two sides and an angle opposite one of them are known;",
      "solve problems using the sine law.",
    ],
    curriculum: "T3 (explore the development of the sine law within acute triangles; solve problems involving acute triangles using the sine law)",
    prior: [
      [S`In a right triangle, \(\sin\theta=\)?`, S`\(\frac{\text{opposite}}{\text{hypotenuse}}\).`],
      [S`Solve \(\frac{x}{\sin40^\circ}=\frac{10}{\sin65^\circ}\).`, S`\(x=\frac{10\sin40^\circ}{\sin65^\circ}\approx7.09\).`],
      [S`Two angles of a triangle are \(48^\circ\) and \(67^\circ\). The third?`, S`\(65^\circ\).`],
    ],
    words: [
      ["Acute triangle", "all three angles less than \\(90^\\circ\\)", ""],
      ["Opposite side", "side \\(a\\) is across from \\(\\angle A\\)", ""],
      ["Altitude", "a perpendicular from a vertex to the opposite side", ""],
      ["Sine law", "\\(\\frac a{\\sin A}=\\frac b{\\sin B}=\\frac c{\\sin C}\\)", ""],
    ],
  }),

  section("📌 Developing the law", S`
  ${fig({ w: 380, items: [...atri(58, 66, 9, { c: "c", a: "a", b: "b" }), { seg: [[9 * Math.sin((66 * Math.PI) / 180) / Math.sin((56 * Math.PI) / 180) * Math.cos((58 * Math.PI) / 180), 0], [9 * Math.sin((66 * Math.PI) / 180) / Math.sin((56 * Math.PI) / 180) * Math.cos((58 * Math.PI) / 180), 9 * Math.sin((66 * Math.PI) / 180) / Math.sin((56 * Math.PI) / 180) * Math.sin((58 * Math.PI) / 180)]], color: "red", dash: true }, { text: "h", at: [4.55, 2.6], color: "red", bold: true }] }, "The altitude h from C splits △ABC into two right triangles.")}
  <ol style="line-height:2">
    <li>In the left right triangle, \(\sin A=\frac hb\), so \(h=b\sin A\).</li>
    <li>In the right right triangle, \(\sin B=\frac ha\), so \(h=a\sin B\).</li>
    <li>So \(a\sin B=b\sin A\); divide by \(\sin A\sin B\): \(\dfrac a{\sin A}=\dfrac b{\sin B}\). An altitude from \(A\) brings in \(\dfrac c{\sin C}\) the same way.</li>
  </ol>
  ${keyIdea(S`Sine law: \(\dfrac a{\sin A}=\dfrac b{\sin B}=\dfrac c{\sin C}\) (or, flipped, \(\dfrac{\sin A}a=\dfrac{\sin B}b=\dfrac{\sin C}c\)). Use it when you know a side and the angle opposite it, plus one more part. Put the unknown on top: the side form to find a side, the sine form to find an angle.`)}`),

  section("📌 Explore", S`<p>Change the angles and the base. The altitude can always be written two ways, and the three ratios \(\frac a{\sin A}\), \(\frac b{\sin B}\), \(\frac c{\sin C}\) always agree.</p>`),

  widget("sineDerive", { init: [55, 65, 8] }),

  section("📌 The routine — the same steps every time", S`
  <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:12px;margin:10px 0;">
    <div style="border:2px solid #1e40af;border-radius:8px;padding:10px 14px;background:#eff6ff;"><strong>To find a SIDE</strong> (e.g. \(b\))
      <ol style="margin:6px 0 0 18px;line-height:1.9">
        <li>Write the law with the unknown side first: \(\dfrac{b}{\sin B}=\dfrac{a}{\sin A}\)</li>
        <li>Substitute the numbers.</li>
        <li>Move the left denominator \(\sin B\) to the right numerator: \(b=\dfrac{a\sin B}{\sin A}\)</li>
        <li>Calculate.</li>
      </ol></div>
    <div style="border:2px solid #be123c;border-radius:8px;padding:10px 14px;background:#fff1f2;"><strong>To find an ANGLE</strong> (e.g. \(\angle A\))
      <ol style="margin:6px 0 0 18px;line-height:1.9">
        <li>Write the law with the unknown angle first: \(\dfrac{\sin A}{a}=\dfrac{\sin B}{b}\)</li>
        <li>Substitute the numbers.</li>
        <li>Move the left denominator \(a\) to the right numerator: \(\sin A=\dfrac{a\sin B}{b}\)</li>
        <li>Calculate \(\sin A\), then \(\angle A=\sin^{-1}(\dots)\).</li>
      </ol></div>
  </div>
  ${watchOut([
    "Each side is paired with the angle opposite it — a with A, b with B.",
    "Find the third angle first when two angles are known: they add to 180°.",
    "The pair on the right must be a side and its opposite angle that are BOTH known.",
    "Keep the calculator in degree mode and round only at the end.",
    "Check: the largest side is opposite the largest angle.",
  ])}`),

  examples([
    ["Find a side (AAS)", S`In acute \(\triangle ABC\), \(\angle A=48^\circ\), \(\angle B=67^\circ\) and \(a=12\). Find \(b\).`,
      e1.steps,
      S`\(b\approx${e1.v.toFixed(1)}\)`,
      fig({ w: 320, items: atri(48, 67, 12 * sinD(65) / sinD(48), { a: "a = 12", b: "b = ?", A: "48°", B: "67°" }) })],
    ["Third angle first (ASA)", S`In acute \(\triangle ABC\), \(\angle A=52^\circ\), \(\angle B=71^\circ\) and \(c=15\). Find \(a\) and \(b\).`,
      [...e2C.steps, S`<em>Find \(a\).</em>`, ...e2a.steps, S`<em>Find \(b\).</em>`, ...e2b.steps],
      S`\(a\approx${e2a.v.toFixed(1)}\), \(b\approx${e2b.v.toFixed(1)}\)`,
      fig({ w: 320, items: atri(52, 71, 15, { c: "c = 15", a: "a = ?", b: "b = ?", A: "52°", B: "71°", C: "57°" }) })],
    ["Find an angle", S`In acute \(\triangle ABC\), \(a=9\), \(b=11\) and \(\angle B=72^\circ\). Find \(\angle A\) and \(\angle C\).`,
      [...e3A.steps, ...e3C.steps],
      S`\(\angle A\approx${e3A.v.toFixed(1)}^\circ\), \(\angle C\approx${e3C.v.toFixed(1)}^\circ\)`,
      fig({ w: 320, items: atri(e3A.v, 72, 11 * sinD(e3C.v) / sinD(72), { a: "a = 9", b: "b = 11", A: "?", B: "72°" }) })],
    ["Solve a triangle", S`In acute \(\triangle PQR\), \(\angle P=55^\circ\), \(\angle Q=60^\circ\) and \(p=20\). Solve the triangle.`,
      [...e4R.steps, S`<em>Find \(q\).</em>`, ...e4q.steps, S`<em>Find \(r\).</em>`, ...e4r.steps, S`Check: the longest side \(r\) is opposite the largest angle \(\angle R\) ✓.`],
      S`\(\angle R=65^\circ\), \(q\approx${e4q.v.toFixed(1)}\), \(r\approx${e4r.v.toFixed(1)}\)`,
      fig({ w: 320, items: atri(55, 60, e4r.v, { names: ["P", "Q", "R"], a: "p = 20", b: "q = ?", c: "r = ?", A: "55°", B: "60°" }) })],
    ["Across a river", S`Points \(A\) and \(B\) are \(200\) m apart on one bank. A tree \(C\) on the far bank makes \(\angle CAB=62^\circ\) and \(\angle CBA=54^\circ\). How far is the tree from \(A\)?`,
      [...e5C.steps, S`\(AC\) is opposite \(\angle B\); \(AB=200\) is opposite \(\angle C\).`, ...e5.steps],
      S`about \(${e5.v.toFixed(0)}\) m`,
      fig({ w: 360, items: atri(62, 54, 200, { c: "200 m", b: "AC = ?", A: "62°", B: "54°", names: ["A", "B", "C (tree)"], fill: "green", color: "green" }) })],
  ]),

  practice([
    q("side", S`In acute \(\triangle ABC\), \(\angle A=40^\circ\), \(\angle B=75^\circ\) and \(a=10\). Find \(b\) to one decimal place.`, num(15.0, 0.06),
      hintSideSine("b", "B", "a", "A"), p1.steps, S`\(15.0\)`),
    q("side", S`In acute \(\triangle ABC\), \(a=14\), \(\angle A=70^\circ\) and \(\angle B=50^\circ\). Find \(b\) to one decimal place.`, num(11.4, 0.06),
      hintSideSine("b", "B", "a", "A"), p2.steps, S`\(11.4\)`),
    q("angle", S`In acute \(\triangle ABC\), \(a=8\), \(b=10\) and \(\angle B=80^\circ\). Find \(\angle A\) to one decimal place.`, num(52.0, 0.06),
      hintAngleSine("A", "a", "B", "b"), p3.steps, S`\(52.0^\circ\)`),
    q("ASA", S`In acute \(\triangle ABC\), \(\angle A=50^\circ\), \(\angle B=62^\circ\) and \(c=20\). Find \(a\) to one decimal place.`, num(16.5, 0.06),
      "Find ∠C first, then start with a/sin A = c/sin C.", [...p4C.steps, ...p4.steps], S`\(16.5\)`),
    q("ratio", S`In a triangle, \(a=12\) and \(\angle A=40^\circ\). Find the common ratio \(\frac a{\sin A}\) to one decimal place.`, num(18.7, 0.06),
      "Substitute a = 12 and A = 40°.", [S`\(\dfrac{a}{\sin A}=\dfrac{12}{\sin40^\circ}\).`, S`Calculate: \(\dfrac{12}{0.6428}\approx18.67\).`], S`\(18.7\)`),
  ]),

  ...hardFor("7.1"),

  wrapUp({
    qas: [
      ["Where does the sine law come from?", "An altitude splits the triangle into two right triangles. The altitude equals b sin A and also a sin B; setting them equal gives a/sin A = b/sin B."],
      ["When can I use the sine law?", "When you know one side and the angle opposite it, plus one more side or angle — for example AAS, ASA (after finding the third angle), or two sides with an angle opposite one of them."],
      ["Which form should I use?", "Always write the unknown first: b/sin B = a/sin A to find side b, sin A/a = sin B/b to find angle A. Then move the left denominator to the right numerator."],
      ["Does it work in right triangles?", "Yes — with C = 90°, sin C = 1 and c/sin C = c, so a/sin A = c gives sin A = a/c, the usual ratio."],
      ["How do I check an answer?", "The angles must add to 180°, and the order of the sides must match the order of their opposite angles."],
    ],
    summary: [
      "a/sin A = b/sin B = c/sin C (from an altitude).",
      "Pair each side with its opposite angle.",
      "Two angles known: find the third first.",
      "To find an angle: solve for sin, then sin⁻¹.",
    ],
    next: "7.2 develops the cosine law for when no side–angle pair is known.",
  }),
];
