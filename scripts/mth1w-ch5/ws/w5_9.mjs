// Worksheet 5.9 — Angles and Parallel Lines (teacher edition)
import { figT } from "./figT.mjs";
import { polygon } from "../figs5.mjs";
import { pl, cross, bend } from "../parallel.mjs";

const R = (d) => (d * Math.PI) / 180;
const apex = (ax, bx, a, b) => { const ta = Math.tan(R(a)), tb = Math.tan(R(b)); const x = (bx * tb + ax * ta) / (ta + tb); return [x, (x - ax) * ta]; };
const arrows = (x, ys) => ys.flatMap((y) => [{ seg: [[x - 0.16, y + 0.13], [x + 0.04, y]], color: "ink", width: 1.8 }, { seg: [[x - 0.16, y - 0.13], [x + 0.04, y]], color: "ink", width: 1.8 }]);
/** triangle ABC with A, B on m (y = 0) and C on l; base angles a at A and b at B; labels for the angles */
function triBetween(a, b, { la = "", lb = "", lc = "", lr = "", ll = "", names = ["A", "B", "C"], fill = "blue" } = {}) {
  const A = [-2, 0], B = [3, 0], C = apex(-2, 3, a, b), x0 = -3.4, x1 = 4.4;
  const it = [{ seg: [[x0, C[1]], [x1, C[1]]], color: "ink" }, { seg: [[x0, 0], [x1, 0]], color: "ink" }, ...arrows(x0 + 0.55, [0, C[1]]),
    ...polygon([A, B, C], { names, fill, color: fill })];
  if (la) it.push({ arc: [B, A, C], label: la, color: "red", r: 0.55, lr: 0.35 });
  if (lb) it.push({ arc: [C, B, A], label: lb, color: "violet", r: 0.55, lr: 0.35 });
  if (lc) it.push({ arc: [A, C, B], label: lc, color: "violet", r: 0.45, lr: 0.3 });
  if (lr) it.push({ arc: [B, C, [x1, C[1]]], label: lr, color: "red", r: 0.55, lr: 0.35 });
  if (ll) it.push({ arc: [[x0, C[1]], C, A], label: ll, color: "green", r: 0.55, lr: 0.35 });
  it.push({ text: "ℓ", at: [x1 + 0.35, C[1]], bold: true }, { text: "m", at: [x1 + 0.35, 0], bold: true });
  return it;
}
const EIGHT = (theta) => pl({ theta, names: ["m", "ℓ", "t"], ang: [["t", "ur", "1", "blue"], ["t", "ul", "2", "red"], ["t", "ll", "3", "blue"], ["t", "lr", "4", "red"], ["b", "ur", "5", "blue"], ["b", "ul", "6", "red"], ["b", "ll", "7", "blue"], ["b", "lr", "8", "red"]] });

const EXAMPLES = [
  { title: "Vertically opposite angles", q: String.raw`Two straight lines cross. One of the angles is $37^\circ$. Find the other three angles.`,
    fig: figT(cross({ theta: 37, ang: [[0, "37°", "red"], [1, "a", "blue"], [2, "b", "red"], [3, "c", "blue"]] }), 4.6),
    steps: [String.raw`\textbf{Rule 1 (straight line):} neighbouring angles add to $180^\circ$, so $a=180^\circ-37^\circ=143^\circ$.`,
      String.raw`\textbf{Rule 2 (vertically opposite):} opposite angles are equal, so $b=37^\circ$ (opposite the $37^\circ$ angle).`,
      String.raw`\textbf{Same rule:} $c$ is opposite $a$, so $c=143^\circ$.`,
      String.raw`\textbf{Check:} angles around a point: $37+143+37+143=360$ \checkmark`],
    ans: String.raw`$143^\circ$, $37^\circ$, $143^\circ$` },
  { title: "Naming the angle pairs", q: String.raw`In the figure, $\ell\parallel m$. Name the relationship for each pair: (a) $\angle2$ and $\angle6$ \quad (b) $\angle4$ and $\angle6$ \quad (c) $\angle4$ and $\angle5$ \quad (d) $\angle1$ and $\angle3$.`,
    fig: figT(EIGHT(64), 6.2),
    steps: [String.raw`\textbf{(a)} $\angle2$ and $\angle6$ are in the same position at each crossing (above the line, left of $t$): \textbf{corresponding} (F), so they are equal.`,
      String.raw`\textbf{(b)} $\angle4$ and $\angle6$ are both between the lines, on opposite sides of $t$: \textbf{alternate} (Z), equal.`,
      String.raw`\textbf{(c)} $\angle4$ and $\angle5$ are both between the lines, on the same side of $t$: \textbf{co-interior} (C), they add to $180^\circ$.`,
      String.raw`\textbf{(d)} $\angle1$ and $\angle3$ are opposite each other at the top crossing: \textbf{vertically opposite} (X), equal.`],
    ans: "(a) corresponding (b) alternate (c) co-interior (d) vertically opposite" },
  { title: "From one angle to all eight", q: String.raw`Two parallel lines are cut by a transversal. The angle above the top line on the left of the transversal is $124^\circ$. Find all eight angles.`,
    fig: figT(pl({ theta: 56, ang: [["t", "ul", "124°", "red"]] }), 5.6),
    steps: [String.raw`\textbf{Top crossing.} The neighbour of $124^\circ$ on the straight line is $180^\circ-124^\circ=56^\circ$. Vertically opposite angles copy these: the four angles are $56^\circ, 124^\circ, 56^\circ, 124^\circ$.`,
      String.raw`\textbf{Bottom crossing (corresponding angles).} With parallel lines each angle at the bottom equals the angle in the same position at the top.`,
      String.raw`\textbf{Result:} at both crossings, right-above $=56^\circ$, left-above $=124^\circ$, left-below $=56^\circ$, right-below $=124^\circ$.`,
      String.raw`\textbf{Check:} co-interior angles add to $180^\circ$: $56+124=180$ \checkmark`],
    ans: String.raw`four angles of $56^\circ$ and four of $124^\circ$` },
  { title: "A road across railway tracks", q: String.raw`A straight road crosses two parallel railway tracks. It makes a $65^\circ$ angle with the first track (above the track, right of the road). Find $x$, the angle below the second track on the left of the road, and $y$, the angle below the second track on the right of the road.`,
    fig: figT(pl({ theta: 65, shape: [["b", "ur"], ["t", "ll"]], ang: [["b", "ur", "65°", "red"], ["t", "ll", "x", "blue"], ["t", "lr", "y", "violet"]] }), 5.6),
    steps: [String.raw`\textbf{Spot the shapes.} The $65^\circ$ angle and $x$ are between the tracks, on opposite sides of the road: a \textbf{Z}.`,
      String.raw`\textbf{Rule (alternate angles):} $x=65^\circ$.`,
      String.raw`\textbf{$y$:} the $65^\circ$ angle and $y$ are between the tracks on the same side of the road: a \textbf{C}, so $y=180^\circ-65^\circ=115^\circ$.`,
      String.raw`\textbf{Check:} $x$ and $y$ sit on a straight line: $65+115=180$ \checkmark`],
    ans: String.raw`$x=65^\circ$, $y=115^\circ$` },
  { title: "Corresponding angles with algebra", q: String.raw`Corresponding angles formed by two parallel lines measure $(5x-20)^\circ$ and $(3x+16)^\circ$. Find $x$ and the angle.`,
    fig: figT(pl({ theta: 70, lr: 0.75, shape: [["b", "ur"], ["t", "ur"]], ang: [["b", "ur", "(3x + 16)°", "red"], ["t", "ur", "(5x − 20)°", "blue"]] }), 5.6),
    steps: [String.raw`\textbf{Rule:} corresponding angles (F) are equal when the lines are parallel.`,
      String.raw`\textbf{Equation:} $5x-20=3x+16$.`,
      String.raw`\textbf{Solve:} subtract $3x$: $2x-20=16$; add $20$: $2x=36$; divide by $2$: $x=18$.`,
      String.raw`\textbf{Angle:} $5(18)-20=70^\circ$. \textbf{Check:} $3(18)+16=70$ \checkmark`],
    ans: String.raw`$x=18$; $70^\circ$` },
  { title: "Alternate angles, then the rest", q: String.raw`Alternate angles formed by two parallel lines measure $(7x+4)^\circ$ and $(9x-20)^\circ$. Find $x$, the angle, and the co-interior angle next to it.`,
    fig: figT(pl({ theta: 88, lr: 0.75, shape: [["b", "ur"], ["t", "ll"]], ang: [["b", "ur", "(9x − 20)°", "red"], ["t", "ll", "(7x + 4)°", "blue"], ["t", "lr", "?", "violet"]] }), 5.2),
    steps: [String.raw`\textbf{Rule:} alternate angles (Z) are equal: $7x+4=9x-20$.`,
      String.raw`\textbf{Solve:} subtract $7x$: $4=2x-20$; add $20$: $24=2x$; so $x=12$.`,
      String.raw`\textbf{Angle:} $7(12)+4=88^\circ$ \quad (check: $9(12)-20=88$ \checkmark).`,
      String.raw`\textbf{Co-interior angle:} $180^\circ-88^\circ=92^\circ$.`],
    ans: String.raw`$x=12$; $88^\circ$; $92^\circ$` },
  { title: "Testing for parallel lines", q: String.raw`A transversal crosses two lines. (a) Two co-interior angles are $112^\circ$ and $68^\circ$. (b) For another pair of lines, two alternate angles are $59^\circ$ and $61^\circ$. In each case, are the lines parallel?`,
    fig: figT(pl({ theta: 61, tilt: 2, ang: [["b", "ur", "61°", "red"], ["t", "ll", "59°", "blue"]] }), 5.2, "Case (b): the lines look parallel, but the angles say no."),
    steps: [String.raw`\textbf{Rule (converse):} lines are parallel exactly when co-interior angles add to $180^\circ$, or alternate angles are equal.`,
      String.raw`\textbf{(a)} $112^\circ+68^\circ=180^\circ$: the C rule holds, so the lines \textbf{are} parallel.`,
      String.raw`\textbf{(b)} $59^\circ\ne61^\circ$: the Z rule fails, so the lines are \textbf{not} parallel.`,
      String.raw`\textbf{Comment:} a $2^\circ$ difference cannot be seen in a drawing; parallel must be shown with angles (or given).`],
    ans: "(a) parallel (b) not parallel" },
  { title: "A triangle between parallel lines", q: String.raw`$\ell\parallel m$. $A$ and $B$ are on $m$ and $C$ is on $\ell$. $\angle CAB=64^\circ$ and $CB$ makes a $39^\circ$ angle with $\ell$ on the right of $C$. Find $\angle ABC$ and $\angle ACB$.`,
    fig: figT(triBetween(64, 39, { la: "64°", lb: "?", lc: "?", lr: "39°" }), 6),
    steps: [String.raw`\textbf{Alternate angles on transversal $CB$:} the $39^\circ$ angle at $C$ and $\angle ABC$ form a Z, so $\angle ABC=39^\circ$.`,
      String.raw`\textbf{Angle sum of $\triangle ABC$:} $\angle ACB=180^\circ-64^\circ-39^\circ=77^\circ$.`,
      String.raw`\textbf{Check (straight line at $C$):} the angle between $\ell$ (left) and $CA$ is $64^\circ$ (Z on $CA$); $64+77+39=180$ \checkmark`],
    ans: String.raw`$\angle ABC=39^\circ$, $\angle ACB=77^\circ$` },
  { title: "The bend between parallel lines", q: String.raw`$\ell\parallel m$. A path leaves $\ell$ at $A$ at $42^\circ$, bends at $B$, and meets $m$ at $C$ at $37^\circ$ (both angles open toward $B$). Find $\angle ABC$.`,
    fig: figT(bend({ a: 42, c: 37, labels: ["42°", "?", "37°"], helper: true }), 5.6),
    steps: [String.raw`\textbf{Construction:} draw a line through $B$ parallel to $\ell$ and $m$ (dashed). It splits $\angle ABC$ into two parts.`,
      String.raw`\textbf{Upper part:} $AB$ is a transversal of $\ell$ and the dashed line; Z: the upper part $=42^\circ$.`,
      String.raw`\textbf{Lower part:} $BC$ is a transversal of the dashed line and $m$; Z: the lower part $=37^\circ$.`,
      String.raw`\textbf{Add:} $\angle ABC=42^\circ+37^\circ=79^\circ$.`],
    ans: String.raw`$79^\circ$` },
];

const PROBLEMS = [
  { level: 1, q: String.raw`Two straight lines cross. One angle is $108^\circ$. Find the other three angles and name the rule for each.`, ans: String.raw`$72^\circ$ (straight line), $108^\circ$ (vertically opposite), $72^\circ$ (vertically opposite)` },
  { level: 1, q: String.raw`Two parallel lines are cut by a transversal and one angle is $49^\circ$. Find the angle corresponding to it, the angle alternate to it, and the angle co-interior to it.`, ans: String.raw`$49^\circ$, $49^\circ$, $131^\circ$` },
  { level: 1, q: String.raw`Use the figure ($\ell\parallel m$). Name the relationship and say whether the angles are equal or add to $180^\circ$: (a) $\angle1$ and $\angle5$ \quad (b) $\angle3$ and $\angle5$ \quad (c) $\angle3$ and $\angle6$ \quad (d) $\angle6$ and $\angle8$.`,
    fig: figT(EIGHT(58), 5.8), ans: "(a) corresponding, equal (b) alternate, equal (c) co-interior, add to 180° (d) vertically opposite, equal" },
  { level: 2, q: String.raw`Corresponding angles formed by parallel lines measure $(6x-15)^\circ$ and $(4x+21)^\circ$. Find $x$ and the angle.`, ans: String.raw`$2x=36$, $x=18$; $93^\circ$` },
  { level: 2, q: String.raw`Co-interior angles formed by parallel lines measure $(x+40)^\circ$ and $(2x+20)^\circ$. Find both angles.`, ans: String.raw`$3x+60=180$, $x=40$: $80^\circ$ and $100^\circ$` },
  { level: 2, q: String.raw`The rungs of a ladder are parallel. One rail makes a $76^\circ$ angle with a rung, measured above the rung on the right of the rail. At the next rung up, find (a) the angle below the rung on the left of the rail and (b) the angle above the rung on the left of the rail. Name each rule.`,
    fig: figT(pl({ theta: 76, d: 1.8, L: 2.2, ang: [["b", "ur", "76°", "red"], ["t", "ll", "a", "blue"], ["t", "ul", "b", "violet"]] }), 4.6), ans: String.raw`(a) $76^\circ$ (alternate) (b) $104^\circ$ (straight line with (a), or corresponding to the obtuse angle at the lower rung)` },
  { level: 2, q: String.raw`Are the lines parallel? Explain. (a) alternate angles $73^\circ$ and $73^\circ$ \quad (b) co-interior angles $95^\circ$ and $95^\circ$ \quad (c) corresponding angles $88^\circ$ and $92^\circ$.`, ans: String.raw`(a) yes, alternate equal (b) no, $95+95=190\ne180$ (c) no, corresponding not equal` },
  { level: 2, q: String.raw`$\ell\parallel m$. $A$, $B$ are on $m$ and $C$ is on $\ell$. $\angle CAB=71^\circ$ and $CB$ makes $44^\circ$ with $\ell$ on the right of $C$. Find the other two angles of $\triangle ABC$.`,
    fig: figT(triBetween(71, 44, { la: "71°", lr: "44°", fill: "green" }), 5.4), ans: String.raw`$\angle ABC=44^\circ$ (alternate), $\angle ACB=65^\circ$` },
  { level: 3, space: 5, q: String.raw`$\ell\parallel m$. A path leaves $\ell$ at $(x+12)^\circ$, bends once between the lines, and meets $m$ at $(2x-6)^\circ$ (both angles open toward the bend). The bend angle is $96^\circ$. Find $x$ and both angles. Show the construction line you use.`, ans: String.raw`bend $=$ sum: $3x+6=96$, $x=30$: $42^\circ$ and $54^\circ$` },
  { level: 3, space: 5, q: String.raw`Prove that co-interior angles between parallel lines add to $180^\circ$. Use only the facts that corresponding angles are equal and that angles on a straight line add to $180^\circ$. Draw and label a figure.`, ans: String.raw`Let the co-interior angles be $p$ (bottom) and $q$ (top). The angle above the top line in the same position as $p$ equals $p$ (corresponding). It and $q$ are on a straight line, so $p+q=180^\circ$.` },
  { level: 3, space: 5, q: String.raw`Trapezoid $ABCD$ has $AB\parallel DC$. $\angle A=(3x+5)^\circ$, $\angle D=(2x+25)^\circ$, $\angle B=(4y-10)^\circ$, $\angle C=(y+40)^\circ$. Find all four angles and check their sum.`,
    fig: figT(polygon([[0, 0], [6, 0], [4.6, 2.6], [1.4, 2.6]], { names: ["D", "C", "B", "A"], fill: "amber", color: "amber" }), 4.6), ans: String.raw`$A$, $D$ co-interior: $5x+30=180$, $x=30$: $95^\circ$, $85^\circ$. $B$, $C$: $5y+30=180$, $y=30$: $110^\circ$, $70^\circ$. Sum $360^\circ$ \checkmark` },
  { level: 3, space: 5, q: String.raw`Two flat mirrors are parallel and face each other. A light ray hits the first mirror at $40^\circ$ to its surface and leaves at $40^\circ$ (the angle in equals the angle out). It then hits the second mirror and reflects the same way. (a) At what angle does it hit the second mirror? (b) Show that the ray leaving the second mirror is parallel to the ray that arrived at the first mirror.`,
    fig: figT([{ seg: [[-2.6, 2], [3.4, 2]], color: "ink", width: 3 }, { seg: [[-2.6, 0], [3.4, 0]], color: "ink", width: 3 }, { poly: [[-1.79, 0.5], [0, 2], [2.38, 0], [3.4, 0.86]], open: true, color: "red" }, { arc: [[-2.6, 2], [0, 2], [-1.79, 0.5]], label: "40°", color: "blue", r: 0.4, lr: 0.3 }, { arc: [[2.38, 0], [0, 2], [3.4, 2]], label: "40°", color: "blue", r: 0.4, lr: 0.3 }, { arc: [[0, 2], [2.38, 0], [-2.6, 0]], label: "?", color: "violet", r: 0.4, lr: 0.3 }], 6),
    ans: String.raw`(a) $40^\circ$ (alternate angles between the mirrors) (b) it leaves the second mirror at $40^\circ$ too; the incoming and outgoing rays make equal corresponding angles with the mirror lines, so they are parallel` },
  { level: 3, space: 5, q: String.raw`$\ell\parallel m$. Two transversals meet at $P$ on $\ell$ and cross $m$ at $Q$ and $R$. Along $\ell$ at $P$, from left to right, the angles are $(3x)^\circ$, $\angle QPR=(x+25)^\circ$ and $(2x+5)^\circ$. Find the three angles of $\triangle PQR$, giving a reason for each.`, ans: String.raw`$6x+30=180$, $x=25$: angles at $P$ are $75^\circ$, $50^\circ$, $55^\circ$. $\angle PQR=75^\circ$, $\angle PRQ=55^\circ$ (alternate), $\angle QPR=50^\circ$; sum $180^\circ$ \checkmark` },
];

export const WS = {
  code: "5.9",
  title: "Angles and Parallel Lines",
  bigideas: String.raw`Where two lines cross, opposite angles are equal and neighbours add to $180^\circ$. When a transversal crosses two \emph{parallel} lines, it crosses both at the same slant, so the four angles at one crossing are copied at the other. That gives three patterns: corresponding angles (F) are equal, alternate angles (Z) are equal, and co-interior angles (C) add to $180^\circ$. The patterns also work backwards to prove lines parallel, and a parallel line through a vertex proves that a triangle's angles add to $180^\circ$.`,
  goals: ["Use straight-line and vertically opposite angles.", "Identify corresponding, alternate and co-interior angles.", "Find unknown angles with parallel lines, giving reasons.", "Decide whether two lines are parallel from angle measures.", "Solve multi-step angle problems with triangles, constructions and algebra."],
  curriculum: "E1.2",
  vocab: [["Transversal", "a line crossing two or more other lines"], ["Parallel lines", "never meet; marked with matching arrows; written $\\ell\\parallel m$"], ["Supplementary", "two angles adding to $180^\\circ$"], ["Corresponding (F)", "same position at each crossing; equal"], ["Alternate (Z)", "between the lines, opposite sides of the transversal; equal"], ["Co-interior (C)", "between the lines, same side of the transversal; add to $180^\\circ$"]],
  hook: String.raw`Show a photo of railway tracks crossing a road, or the painted lines of a parking lot. Ask: “If you measure just one angle where the road meets a track, how many other angles can you work out without measuring?” Collect guesses, then reveal that all eight follow from one.`,
  concepts: [
    ["1. Two lines that cross", String.raw`Neighbouring angles lie on a straight line: they add to $180^\circ$. Opposite angles are \textbf{vertically opposite} and equal (an X). Reason: if the angles in order are $a$, $b$, $c$, then $a+b=180^\circ$ and $b+c=180^\circ$, so $a=c$.
${figT(cross({ theta: 50, ang: [[0, "a", "red"], [1, "b", "blue"], [2, "c", "red"], [3, "d", "blue"]] }), 4.2, "a = c and b = d; a + b = 180°")}`],
    ["2. A transversal crossing parallel lines", String.raw`The transversal $t$ crosses $\ell\parallel m$ at the same slant, so the angles at the two crossings match position by position.
${figT(EIGHT(62), 6.2)}
\begin{tabular}{@{}llll@{}}\toprule Pair & Shape & Where & Rule \\ \midrule
Vertically opposite & X & opposite at one crossing ($\angle1,\angle3$) & equal (always) \\
Corresponding & F & same position at each crossing ($\angle1,\angle5$) & equal \\
Alternate & Z & between the lines, opposite sides of $t$ ($\angle3,\angle5$) & equal \\
Co-interior & C & between the lines, same side of $t$ ($\angle4,\angle5$) & add to $180^\circ$ \\ \bottomrule\end{tabular}
\par\smallskip
With parallel lines all eight angles are either $x$ or $180^\circ-x$. Z works because $\angle3=\angle1$ (vertically opposite) $=\angle5$ (corresponding); C works because $\angle4+\angle3=180^\circ$ and $\angle3=\angle5$.`],
    ["3. F, Z and C shapes", String.raw`Trace the two parallel lines and the transversal. An \textbf{F} (possibly backwards or upside down) marks corresponding angles under its two arms; a \textbf{Z} (possibly backwards or stretched) marks alternate angles in its two corners; a \textbf{C} (or U) marks co-interior angles inside it.
\par\medskip\noindent\begin{minipage}[t]{0.32\linewidth}${figT(pl({ theta: 60, L: 2.6, shape: [["b", "ur"], ["t", "ur"]], ang: [["b", "ur", "60°"], ["t", "ur", "60°"]] }), 3.6, "F: corresponding angles are equal")}\end{minipage}
\hfill\begin{minipage}[t]{0.32\linewidth}${figT(pl({ theta: 60, L: 2.6, shape: [["b", "ur"], ["t", "ll"]], ang: [["b", "ur", "60°"], ["t", "ll", "60°"]] }), 3.6, "Z: alternate angles are equal")}\end{minipage}
\hfill\begin{minipage}[t]{0.32\linewidth}${figT(pl({ theta: 60, L: 2.6, shape: [["b", "ur"], ["t", "lr"]], ang: [["b", "ur", "60°"], ["t", "lr", "120°"]] }), 3.6, "C: co-interior angles add to 180°")}\end{minipage}`],
    ["4. Proving lines parallel, and the triangle sum", String.raw`\textbf{Converse.} If a transversal makes equal corresponding angles, equal alternate angles, or co-interior angles adding to $180^\circ$, the lines are parallel. If not, they are not parallel --- even when the drawing looks parallel.
${figT(pl({ theta: 70, tilt: 8, ang: [["b", "ur", "70°"], ["t", "ur", "62°", "blue"]] }), 4.6, "70° ≠ 62°: not parallel")}
\textbf{Triangle sum.} Through vertex $C$ draw a line parallel to $AB$. The angles at $C$ beside the triangle equal $\angle A$ and $\angle B$ (two Z shapes), and the three angles at $C$ form a straight line, so $\angle A+\angle B+\angle C=180^\circ$.
${(() => { const A = [0, 0], B = [6, 0], C = apex(0, 6, 52, 66); return figT([{ seg: [[-1.4, C[1]], [7.4, C[1]]], color: "gray", dash: true }, ...polygon([A, B, C], { names: ["A", "B", "C"], fill: "blue" }), { arc: [B, A, C], label: "a", color: "red", r: 0.6, lr: 0.35 }, { arc: [C, B, A], label: "b", color: "green", r: 0.6, lr: 0.35 }, { arc: [[-1.4, C[1]], C, A], label: "a", color: "red", r: 0.6, lr: 0.35 }, { arc: [A, C, B], label: "c", color: "violet", r: 0.5, lr: 0.3 }, { arc: [B, C, [7.4, C[1]]], label: "b", color: "green", r: 0.6, lr: 0.35 }], 5, "a + c + b = 180° on the line through C"); })()}
\textbf{The bend.} When a path bends once between two parallel lines, draw a third parallel line through the bend: the bend angle is the sum of the two angles the path makes with the lines.`],
  ],
  tips: ["Insist on a reason for every angle: “alternate, $\\ell\\parallel m$”, “corresponding”, “co-interior”, “vertically opposite”, “straight line”.", "F, Z and C need parallel lines; X and straight-line facts are always true.", "Students often make C angles equal --- they are supplementary.", "Have students trace the transversal in colour before naming a pair.", "A drawing that \\emph{looks} parallel proves nothing; ask for angle evidence."],
  examples: EXAMPLES,
  problems: PROBLEMS,
};
