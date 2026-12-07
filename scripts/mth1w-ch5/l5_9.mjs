// MTH1W 5.9 — Angles and Parallel Lines (NEW lesson, placed after 5.8; the review became 5.10)
import { intro, section, keyIdea, widget, examples, practice, hard, wrapUp, watchOut, table, q, num, choice } from "./lib.mjs";
import { fig, polygon } from "./figs5.mjs";
import { pl, cross, bend } from "./parallel.mjs";

export const TITLE = "5.9 Angles and Parallel Lines";
export const NEW = { id: "5c5e7c1a-0a59-4d1e-9c59-c5a9f0000590", position: 40 };

const R = (d) => (d * Math.PI) / 180;
/** apex of a triangle on base A=(ax,0), B=(bx,0) with base angles a (at A) and b (at B) */
const apex = (ax, bx, a, b) => { const ta = Math.tan(R(a)), tb = Math.tan(R(b)); const x = (bx * tb + ax * ta) / (ta + tb); return [x, (x - ax) * ta]; };
const row = (...figs) => `<div style="display:flex;flex-wrap:wrap;gap:6px;justify-content:center;">${figs.join("")}</div>`;

// example 5: triangle between two parallel lines
const E5 = (() => { const A = [-2, 0], B = [3, 0], C = apex(-2, 3, 58, 47); return { A, B, C }; })();
// triangle-sum proof figure
const TP = (() => { const A = [0, 0], B = [6, 0], C = apex(0, 6, 55, 68); return { A, B, C }; })();

// HOLD_WIDGETS=1 leaves out the new parallelAngles explorer, for loading the lesson into the live database
// before the widget code is deployed (otherwise live pages show "Unknown widget"). Re-apply without it after the deploy.
export const blocks = () => allBlocks().filter((b) => !(process.env.HOLD_WIDGETS && b.type === "widget" && b.widget === "parallelAngles"));
const allBlocks = () => [
  intro({
    icon: "📐",
    title: "Angles and Parallel Lines",
    overview: String.raw`Railway tracks, ladder rungs, window frames and parking-lot lines are parallel lines, and a road, a rail or a brace that crosses them is a <strong>transversal</strong>. The crossing makes eight angles, but you only need to know one of them: the other seven follow from four patterns, the X, F, Z and C shapes. This lesson names the patterns, explains why they work, and uses them to find unknown angles, to test whether lines are parallel and to prove that a triangle's angles add to \(180^\circ\).`,
    goals: [
      "use angles on a straight line and vertically opposite angles (the X shape);",
      "identify corresponding (F), alternate (Z) and co-interior (C) angles when a transversal crosses two lines;",
      "find unknown angles formed by parallel lines and a transversal, giving a reason for each step;",
      "decide whether two lines are parallel from the angles they make with a transversal;",
      "combine parallel-line angles with triangle facts and algebra to solve multi-step problems.",
    ],
    curriculum: "E1.2 (analyse designs using geometric relationships: angle properties of parallel lines)",
    prior: [
      [String.raw`Angles on a straight line add to…?`, String.raw`\(180^\circ\).`],
      [String.raw`Angles around a point add to…?`, String.raw`\(360^\circ\).`],
      [String.raw`Two angles of a triangle are \(50^\circ\) and \(60^\circ\). The third?`, String.raw`\(180^\circ-50^\circ-60^\circ=70^\circ\).`],
    ],
    words: [
      ["Parallel lines", "lines in a plane that never meet; marked with matching arrows", "rails of a track"],
      ["Transversal", "a line that crosses two or more other lines", "a road across the rails"],
      ["Supplementary angles", "two angles that add to 180°", "\\(70^\\circ\\) and \\(110^\\circ\\)"],
      ["Vertically opposite angles (X)", "the opposite angles where two lines cross; always equal", "\\(50^\\circ\\) and \\(50^\\circ\\)"],
      ["Corresponding angles (F)", "angles in the same position at each crossing", "both above the line, right of the transversal"],
      ["Alternate angles (Z)", "angles between the lines on opposite sides of the transversal", "inside the Z"],
      ["Co-interior angles (C)", "angles between the lines on the same side of the transversal", "inside the C"],
    ],
  }),

  section("📌 Two lines that cross", String.raw`
  ${fig({ w: 300, items: cross({ theta: 50, ang: [[0, "50°", "red"], [1, "130°", "blue"], [2, "50°", "red"], [3, "130°", "blue"]] }) }, "Two crossing lines: opposite angles are equal, neighbours add to 180°.")}
  <p>Where two lines cross, four angles meet. Neighbouring angles sit on a straight line, so they add to \(180^\circ\) (they are <strong>supplementary</strong>). Opposite angles are <strong>vertically opposite</strong> and are equal — they form an <strong>X</strong>.</p>
  ${keyIdea(String.raw`Why vertically opposite angles are equal: call the angles \(a\), \(b\), \(c\) in order. Then \(a+b=180^\circ\) and \(b+c=180^\circ\) (straight lines), so \(a=180^\circ-b=c\).`)}`),

  section("📌 A transversal crossing parallel lines", String.raw`
  ${fig({ w: 360, items: pl({ theta: 62, names: ["m", "ℓ", "t"], ang: [["t", "ur", "1", "blue"], ["t", "ul", "2", "red"], ["t", "ll", "3", "blue"], ["t", "lr", "4", "red"], ["b", "ur", "5", "blue"], ["b", "ul", "6", "red"], ["b", "ll", "7", "blue"], ["b", "lr", "8", "red"]] }) }, "Transversal t crosses the parallel lines ℓ and m (the arrows mean parallel). Eight angles: four at each crossing.")}
  <p>Because \(\ell\parallel m\), the transversal crosses both lines at the <em>same slant</em>. So the four angles at the top crossing are an exact copy of the four at the bottom: angle 1 matches angle 5, angle 2 matches angle 6, and so on. From this one fact come three patterns:</p>
  ${row(
    fig({ w: 210, items: pl({ theta: 60, L: 2.6, shape: [["b", "ur"], ["t", "ur"]], ang: [["b", "ur", "60°"], ["t", "ur", "60°"]] }) }, "F: corresponding angles are equal"),
    fig({ w: 210, items: pl({ theta: 60, L: 2.6, shape: [["b", "ur"], ["t", "ll"]], ang: [["b", "ur", "60°"], ["t", "ll", "60°"]] }) }, "Z: alternate angles are equal"),
    fig({ w: 210, items: pl({ theta: 60, L: 2.6, shape: [["b", "ur"], ["t", "lr"]], ang: [["b", "ur", "60°"], ["t", "lr", "120°"]] }) }, "C: co-interior angles add to 180°"),
  )}
  ${table(["Pair", "Shape", "Where", "Rule (parallel lines only)", "Pairs in the figure above"], [
    ["Vertically opposite", "X", "opposite each other at one crossing", "equal (always true)", "1 & 3, 2 & 4, 5 & 7, 6 & 8"],
    ["Corresponding", "F", "same position at each crossing", "equal", "1 & 5, 2 & 6, 3 & 7, 4 & 8"],
    ["Alternate", "Z", "between the lines, opposite sides of t", "equal", "3 & 5, 4 & 6"],
    ["Co-interior", "C", "between the lines, same side of t", "add to 180°", "3 & 6, 4 & 5"],
  ])}
  ${keyIdea(String.raw`With parallel lines, all eight angles take only <strong>two</strong> sizes: an acute angle \(x\) and its supplement \(180^\circ-x\). Know one angle and you know all eight.`)}
  <p>Why Z works: angle 3 equals angle 1 (vertically opposite), and angle 1 equals angle 5 (corresponding). So angle 3 \(=\) angle 5. Why C works: angle 4 \(+\) angle 3 \(=180^\circ\) (straight line) and angle 3 \(=\) angle 5, so angle 4 \(+\) angle 5 \(=180^\circ\).</p>`),

  widget("parallelAngles"),

  section("📌 Are the lines parallel?", String.raw`
  <p>The rules also work backwards. If a transversal makes <strong>equal corresponding angles</strong>, or <strong>equal alternate angles</strong>, or <strong>co-interior angles that add to \(180^\circ\)</strong>, then the two lines are parallel. If the rule fails, they are not.</p>
  ${fig({ w: 330, items: pl({ theta: 70, tilt: 8, ang: [["b", "ur", "70°"], ["t", "ur", "62°", "blue"]] }) }, "Corresponding angles 70° and 62° are not equal, so these lines are not parallel: they meet far to the left.")}
  <p>This is how a carpenter checks that two shelves are parallel, or a surveyor checks that two property lines are: measure the angle each one makes with the same crossing line.</p>`),

  section("📌 Why a triangle's angles add to 180°", String.raw`
  ${fig({ w: 340, items: [
    { seg: [[-1.6, TP.C[1]], [7.6, TP.C[1]]], color: "gray", dash: true },
    ...polygon([TP.A, TP.B, TP.C], { names: ["A", "B", "C"], fill: "blue", color: "blue" }),
    { arc: [TP.B, TP.A, TP.C], label: "a", color: "red", r: 0.6, lr: 0.35 },
    { arc: [TP.C, TP.B, TP.A], label: "b", color: "green", r: 0.6, lr: 0.35 },
    { arc: [[-1.6, TP.C[1]], TP.C, TP.A], label: "a", color: "red", r: 0.6, lr: 0.35 },
    { arc: [TP.A, TP.C, TP.B], label: "c", color: "violet", r: 0.5, lr: 0.3 },
    { arc: [TP.B, TP.C, [7.6, TP.C[1]]], label: "b", color: "green", r: 0.6, lr: 0.35 },
  ] }, "Draw the line through C parallel to AB. The two Z shapes copy a and b to the top.")}
  <p>Draw a line through \(C\) parallel to \(AB\). Side \(CA\) is a transversal, so the angle at \(C\) on the left equals \(a\) (a Z). Side \(CB\) is a transversal too, so the angle on the right equals \(b\) (another Z). At \(C\) the three angles \(a\), \(c\), \(b\) sit on a straight line, so \(a+b+c=180^\circ\). This works for every triangle, which is why the angle sum you used in 5.2 is always \(180^\circ\).</p>
  ${watchOut([
    "F, Z and C only work when the lines are parallel. Look for the arrow marks or the word “parallel” before you use them.",
    "A Z can be drawn backwards (like an S) or stretched: alternate angles are still equal.",
    "C angles are not equal — they add to 180°. Equal C angles happen only when both are 90°.",
    "First find the transversal: the line that crosses both parallel lines. In a busy figure, trace it with your finger.",
    "Write the reason beside every step: “corresponding, ℓ ∥ m”, “alternate, ℓ ∥ m”, “co-interior, ℓ ∥ m”, “vertically opposite”, “straight line”.",
  ])}`),

  examples([
    ["Know one, find the rest", String.raw`Lines \(\ell\parallel m\) are crossed by a transversal. One angle at the lower crossing is \(72^\circ\). Find \(a\), \(b\) and \(c\) in the figure and give a reason for each.`,
      [String.raw`<b>Given.</b> \(\ell\parallel m\), and the angle below \(\ell\) on the right of the transversal is \(72^\circ\). Goal: \(a\), \(b\), \(c\).`,
        String.raw`<b>Find \(a\) — corresponding angles (F).</b> \(a\) sits in the same position at the top crossing as the \(72^\circ\) angle at the bottom crossing: above its line, right of the transversal. With \(\ell\parallel m\), corresponding angles are equal: \(a=72^\circ\).`,
        String.raw`<b>Find \(b\) — co-interior angles (C).</b> \(b\) and the \(72^\circ\) angle are both between the lines and on the same side of the transversal, so they add to \(180^\circ\): \(b=180^\circ-72^\circ=108^\circ\).`,
        String.raw`<b>Find \(c\) — straight line.</b> \(c\) and the \(72^\circ\) angle sit side by side on line \(m\), so \(c=180^\circ-72^\circ=108^\circ\).`,
        String.raw`<b>Check.</b> Every angle is \(72^\circ\) or its supplement \(108^\circ\) ✓, and \(b\) and \(c\) are both obtuse like the picture shows ✓.`],
      String.raw`\(a=72^\circ\), \(b=108^\circ\), \(c=108^\circ\)`,
      fig({ w: 340, items: pl({ theta: 72, names: ["m", "ℓ"], ang: [["b", "ur", "72°", "red"], ["t", "ur", "a", "blue"], ["t", "lr", "b", "violet"], ["b", "lr", "c", "green"]] }) })],
    ["A Z in a bridge truss", String.raw`A truss has two parallel horizontal beams joined by a diagonal brace. The brace makes a \(38^\circ\) angle with the bottom beam. Find the angle \(x\) between the brace and the top beam on the other side, and the obtuse angle \(y\) next to it.`,
      [String.raw`<b>Given.</b> The beams are parallel and the brace is a transversal. The \(38^\circ\) angle is at the bottom, right of the brace.`,
        String.raw`<b>Spot the shape.</b> Follow bottom beam → brace → top beam: it traces a <strong>Z</strong>. The \(38^\circ\) angle and \(x\) sit in the two corners of the Z, so they are alternate angles.`,
        String.raw`<b>Rule (alternate angles).</b> With parallel lines, alternate angles are equal: \(x=38^\circ\).`,
        String.raw`<b>Find \(y\) — straight line.</b> \(x\) and \(y\) make a straight angle on the top beam: \(y=180^\circ-38^\circ=142^\circ\).`,
        String.raw`<b>Check (corresponding angles).</b> \(y\) is above the top beam, left of the brace. The angle in the same position at the bottom beam is on a straight line with \(38^\circ\), so it is \(142^\circ\). Corresponding angles are equal, so \(y=142^\circ\) ✓.`],
      String.raw`\(x=38^\circ\), \(y=142^\circ\)`,
      fig({ w: 360, items: pl({ theta: 38, L: 3.8, shape: [["b", "ur"], ["t", "ll"]], ang: [["b", "ur", "38°", "red"], ["t", "ll", "x", "blue"], ["t", "ul", "y", "violet"]] }) })],
    ["Co-interior angles with algebra", String.raw`Two parallel lines are crossed by a transversal. Two co-interior angles measure \((2x-7)^\circ\) and \((3x+12)^\circ\). Find \(x\) and both angles.`,
      [String.raw`<b>Rule (co-interior angles).</b> Between parallel lines, on the same side of the transversal, the two angles add to \(180^\circ\).`,
        String.raw`<b>Equation.</b> \((2x-7)+(3x+12)=180\).`,
        String.raw`<b>Collect like terms.</b> \(5x+5=180\).`,
        String.raw`<b>Solve.</b> Subtract \(5\): \(5x=175\). Divide by \(5\): \(x=35\).`,
        String.raw`<b>Angles.</b> \(2(35)-7=70-7=63^\circ\) and \(3(35)+12=105+12=117^\circ\).`,
        String.raw`<b>Check.</b> \(63+117=180\) ✓; one angle is acute and one obtuse, as in the figure ✓.`],
      String.raw`\(x=35\); \(63^\circ\) and \(117^\circ\)`,
      fig({ w: 340, items: pl({ theta: 63, lr: 0.75, shape: [["b", "ur"], ["t", "lr"]], ang: [["b", "ur", "(2x − 7)°", "red"], ["t", "lr", "(3x + 12)°", "blue"]] }) })],
    ["Are the shelves parallel?", String.raw`Two shelves are fixed to a slanted wall support. The support makes an \(81^\circ\) angle with the lower shelf and a \(79^\circ\) angle with the upper shelf, both measured in the same position (above the shelf, right of the support). (a) Are the shelves parallel? (b) A second pair of shelves makes co-interior angles of \(104^\circ\) and \(76^\circ\) with its support. Are those shelves parallel?`,
      [String.raw`<b>Rule (converse).</b> Two lines are parallel exactly when corresponding angles are equal — or, equally, when co-interior angles add to \(180^\circ\).`,
        String.raw`<b>(a) Compare the corresponding angles.</b> \(81^\circ\ne79^\circ\), so the F rule fails and the shelves are <strong>not</strong> parallel. The \(2^\circ\) difference is too small to see, which is why carpenters measure instead of trusting their eyes.`,
        String.raw`<b>(b) Add the co-interior angles.</b> \(104^\circ+76^\circ=180^\circ\), so the C rule holds and these shelves <strong>are</strong> parallel.`,
        String.raw`<b>Check (b) another way.</b> The angle next to \(104^\circ\) on its straight line is \(180^\circ-104^\circ=76^\circ\), and it is corresponding to the other \(76^\circ\) angle: equal ✓.`],
      String.raw`(a) not parallel; (b) parallel`,
      fig({ w: 330, items: pl({ theta: 81, tilt: 2, ang: [["b", "ur", "81°", "red"], ["t", "ur", "79°", "blue"]] }) }, "The shelves look parallel, but the angles show they are not.")],
    ["A triangle between parallel lines", String.raw`Lines \(\ell\parallel m\). Points \(A\) and \(B\) are on \(m\) and \(C\) is on \(\ell\). \(\angle CAB=58^\circ\), and \(CB\) makes a \(47^\circ\) angle with \(\ell\) on the right of \(C\). Find \(\angle ABC\) and \(\angle ACB\).`,
      [String.raw`<b>Given.</b> \(\triangle ABC\) has its base on \(m\) and its top vertex on \(\ell\). Goal: the two other angles of the triangle.`,
        String.raw`<b>Find \(\angle ABC\) — alternate angles.</b> \(CB\) is a transversal of \(\ell\) and \(m\). The \(47^\circ\) angle (at \(C\), right side) and \(\angle ABC\) (at \(B\), left side) are between the lines on opposite sides of \(CB\): a Z. So \(\angle ABC=47^\circ\).`,
        String.raw`<b>Find \(\angle ACB\) — angle sum of a triangle.</b> \(\angle ACB=180^\circ-58^\circ-47^\circ=75^\circ\).`,
        String.raw`<b>Check with the straight line at \(C\).</b> By a Z on transversal \(CA\), the angle between \(\ell\) (left) and \(CA\) is \(58^\circ\). The three angles along \(\ell\) at \(C\): \(58+75+47=180\) ✓.`],
      String.raw`\(\angle ABC=47^\circ\), \(\angle ACB=75^\circ\)`,
      fig({ w: 360, items: [
        { seg: [[-3.4, E5.C[1]], [4.4, E5.C[1]]], color: "ink" }, { seg: [[-3.4, 0], [4.4, 0]], color: "ink" },
        ...[0, E5.C[1]].flatMap((y) => [{ seg: [[-2.86, y + 0.13], [-2.66, y]], color: "ink", width: 1.8 }, { seg: [[-2.86, y - 0.13], [-2.66, y]], color: "ink", width: 1.8 }]),
        ...polygon([E5.A, E5.B, E5.C], { names: ["A", "B", "C"], fill: "blue", color: "blue" }),
        { arc: [E5.B, E5.A, E5.C], label: "58°", color: "red", r: 0.55, lr: 0.35 },
        { arc: [E5.B, E5.C, [4.4, E5.C[1]]], label: "47°", color: "red", r: 0.55, lr: 0.35 },
        { arc: [E5.C, E5.B, E5.A], label: "?", color: "violet", r: 0.55, lr: 0.3 },
        { arc: [E5.A, E5.C, E5.B], label: "?", color: "violet", r: 0.45, lr: 0.3 },
        { text: "ℓ", at: [4.75, E5.C[1]], bold: true }, { text: "m", at: [4.75, 0], bold: true },
      ] })],
  ]),

  practice([
    q("corresponding", String.raw`Two parallel lines are crossed by a transversal. One angle is \(115^\circ\). Find the angle corresponding to it.`, num(115),
      "Corresponding angles (F) are equal when the lines are parallel.", [String.raw`Corresponding angles are equal: \(115^\circ\).`], String.raw`\(115^\circ\)`),
    q("co-interior", String.raw`Two parallel lines are crossed by a transversal. One angle between the lines is \(47^\circ\). Find the co-interior angle on the same side of the transversal.`, num(133),
      "Co-interior angles (C) add to 180°.", [String.raw`\(180-47=133\).`], String.raw`\(133^\circ\)`),
    q("crossing lines", String.raw`Two lines cross. One of the four angles is \(3\) times its neighbour. Find the larger angle.`, num(135),
      "Neighbours on a straight line add to 180°.", [String.raw`\(x+3x=180\), so \(4x=180\) and \(x=45\).`, String.raw`Larger angle: \(3\times45=135\).`], String.raw`\(135^\circ\)`),
    q("corresponding algebra", String.raw`Corresponding angles formed by parallel lines measure \((4x-18)^\circ\) and \((2x+30)^\circ\). Find the size of each angle.`, num(78),
      "Corresponding angles are equal: set the expressions equal and solve for x first.", [String.raw`\(4x-18=2x+30\), so \(2x=48\) and \(x=24\).`, String.raw`\(4(24)-18=78\).`], String.raw`\(78^\circ\)`),
    q("parallel?", String.raw`A transversal makes alternate angles of \(64^\circ\) and \(66^\circ\) with two lines. Are the lines parallel?`, choice(["yes", "no"], 1),
      "Parallel lines give equal alternate angles.", [String.raw`\(64^\circ\ne66^\circ\), so the Z rule fails.`], "no"),
  ]),

  ...hard([
    ["The bend between parallel lines", String.raw`Lines \(\ell\parallel m\). A path leaves \(\ell\) at \(A\), bends at \(B\) between the lines, and meets \(m\) at \(C\). The path makes \(34^\circ\) with \(\ell\) at \(A\) and \(51^\circ\) with \(m\) at \(C\), both angles opening toward \(B\). Find the bend angle \(\angle ABC\).`,
      [String.raw`<b>Plan.</b> No transversal crosses both lines, so make one: draw a third line through \(B\) parallel to \(\ell\) and \(m\) (dashed). It splits \(\angle ABC\) into an upper part and a lower part.`,
        String.raw`<b>Upper part — alternate angles.</b> \(AB\) is a transversal of \(\ell\) and the dashed line. The \(34^\circ\) angle at \(A\) and the upper part at \(B\) form a Z, so the upper part is \(34^\circ\).`,
        String.raw`<b>Lower part — alternate angles.</b> \(BC\) is a transversal of the dashed line and \(m\). The \(51^\circ\) angle at \(C\) and the lower part at \(B\) form a Z, so the lower part is \(51^\circ\).`,
        String.raw`<b>Add.</b> \(\angle ABC=34^\circ+51^\circ=85^\circ\).`,
        String.raw`<b>General rule.</b> The bend angle equals the sum of the two angles the path makes with the parallel lines.`],
      String.raw`\(\angle ABC=85^\circ\)`,
      fig({ w: 330, items: bend({ a: 34, c: 51, labels: ["34°", "?", "51°"], helper: true }) })],
    ["Two transversals and a triangle", String.raw`Lines \(\ell\parallel m\). Two transversals meet at \(P\) on \(\ell\) and cross \(m\) at \(Q\) and \(R\). Along \(\ell\) at \(P\), from left to right, the three angles are \((2x)^\circ\), \(\angle QPR=(x+20)^\circ\) and \((3x-8)^\circ\). Find the three angles of \(\triangle PQR\).`,
      [String.raw`<b>Straight line at \(P\).</b> The three angles fill the straight angle along \(\ell\): \(2x+(x+20)+(3x-8)=180\).`,
        String.raw`<b>Solve.</b> \(6x+12=180\), so \(6x=168\) and \(x=28\). The angles at \(P\) are \(56^\circ\), \(48^\circ\) and \(76^\circ\).`,
        String.raw`<b>Angle at \(Q\) — alternate angles.</b> \(PQ\) is a transversal; the \(56^\circ\) angle at \(P\) (left) and \(\angle PQR\) (at \(Q\), right) form a Z, so \(\angle PQR=56^\circ\).`,
        String.raw`<b>Angle at \(R\) — alternate angles.</b> In the same way, on transversal \(PR\): \(\angle PRQ=76^\circ\).`,
        String.raw`<b>Check with the triangle sum.</b> \(56+48+76=180\) ✓ — this is exactly the triangle-sum proof from the notes.`],
      String.raw`\(\angle QPR=48^\circ\), \(\angle PQR=56^\circ\), \(\angle PRQ=76^\circ\)`,
      (() => { const Q = [0, 0], Rr = [4, 0], P = apex(0, 4, 56, 76); return fig({ w: 340, items: [
        { seg: [[-2.4, P[1]], [6.2, P[1]]], color: "ink" }, { seg: [[-2.4, 0], [6.2, 0]], color: "ink" },
        ...[0, P[1]].flatMap((y) => [{ seg: [[-1.86, y + 0.13], [-1.66, y]], color: "ink", width: 1.8 }, { seg: [[-1.86, y - 0.13], [-1.66, y]], color: "ink", width: 1.8 }]),
        ...polygon([Q, Rr, P], { names: ["Q", "R", "P"], fill: "green", color: "green" }),
        { arc: [[-2.4, P[1]], P, Q], label: "2x", color: "red", r: 0.5, lr: 0.35 },
        { arc: [Q, P, Rr], label: "x + 20", color: "violet", r: 0.7, lr: 0.55 },
        { arc: [Rr, P, [6.2, P[1]]], label: "3x − 8", color: "blue", r: 0.5, lr: 0.5 },
        { text: "ℓ", at: [6.5, P[1]], bold: true }, { text: "m", at: [6.5, 0], bold: true },
      ] }); })()],
  ], [
    q("bend", String.raw`Lines \(\ell\parallel m\). A path leaves \(\ell\) at \(28^\circ\), bends once between the lines, and meets \(m\) at \(63^\circ\) (both angles opening toward the bend). Find the bend angle.`, num(91),
      "Draw a third parallel line through the bend: two Z shapes.", [String.raw`Bend \(=28^\circ+63^\circ=91^\circ\).`], String.raw`\(91^\circ\)`),
    q("bend backwards", String.raw`Same set-up: the bend angle is \(110^\circ\) and the path leaves \(\ell\) at \(45^\circ\). At what angle does it meet \(m\)?`, num(65),
      "Bend angle = sum of the two angles.", [String.raw`\(110-45=65\).`], String.raw`\(65^\circ\)`),
    q("two sizes", String.raw`Two parallel lines are cut by a transversal. One of the eight angles is \(30^\circ\) more than twice another, and the two are not equal. Find the smaller of these two angles.`, num(50),
      "Unequal angles in this figure are supplementary.", [String.raw`\(x+(2x+30)=180\), so \(3x=150\) and \(x=50\).`], String.raw`\(50^\circ\)`),
    q("parallelogram", String.raw`In a parallelogram, two neighbouring angles are \((2x+14)^\circ\) and \((3x+6)^\circ\). Find the larger angle.`, num(102),
      "Opposite sides are parallel, so neighbouring angles are co-interior.", [String.raw`\(5x+20=180\), so \(x=32\).`, String.raw`\(3(32)+6=102\) (the other is \(78\)).`], String.raw`\(102^\circ\)`),
    q("Z bracket", String.raw`A Z-shaped bracket has parallel top and bottom arms. The middle bar makes \((5x-12)^\circ\) with the top arm and \((3x+20)^\circ\) with the bottom arm, inside the Z. Find the angle.`, num(68),
      "Alternate angles are equal.", [String.raw`\(5x-12=3x+20\), so \(x=16\).`, String.raw`\(5(16)-12=68\).`], String.raw`\(68^\circ\)`),
  ], "These combine several rules in one figure, need a construction line, or hide an equation."),

  wrapUp({
    qas: [
      ["Why do the F, Z and C rules need parallel lines?", "They all come from the fact that the transversal crosses both lines at the same slant. Tilt one line and its angles change while the other line's do not — move the explorer to “not parallel” and watch the rules break."],
      ["How do I remember which pairs are equal?", "F and Z angles are equal. C angles add to 180°. X (vertically opposite) angles are always equal, even without parallel lines."],
      ["The Z in my figure looks like an S. Does that matter?", "No. A backwards, stretched or upside-down Z still marks alternate angles: two angles between the lines, on opposite sides of the transversal."],
      ["How can I prove two lines are parallel?", "Show that a transversal makes equal corresponding angles, equal alternate angles, or co-interior angles that add to 180°. One pair is enough."],
      ["Where do these angles show up outside math class?", "Railways and level crossings, ladders, staircases and railings, roof trusses and bridges, parking-lot lines, window frames, and light reflecting between parallel mirrors."],
    ],
    summary: [
      "Straight line: 180°. Vertically opposite angles (X) are equal.",
      "Parallel lines + transversal: corresponding (F) equal; alternate (Z) equal; co-interior (C) add to 180°.",
      "All eight angles are x or 180° − x.",
      "Converse: equal F or Z angles, or C angles adding to 180°, prove the lines are parallel.",
      "A parallel line through a vertex proves that a triangle's angles add to 180°.",
    ],
    next: "5.10 reviews the whole chapter.",
  }),
];
