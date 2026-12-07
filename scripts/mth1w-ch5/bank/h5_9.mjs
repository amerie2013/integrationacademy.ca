// 5.9 Angles and Parallel Lines — 20 hard questions
import { mc, ms, num, tf } from "./kit.mjs";
import { figDoc, polygon } from "./fig.mjs";
import { bend, pl } from "../parallel.mjs";

const R = (d) => (d * Math.PI) / 180;
const apex = (ax, bx, a, b) => { const ta = Math.tan(R(a)), tb = Math.tan(R(b)); const x = (bx * tb + ax * ta) / (ta + tb); return [x, (x - ax) * ta]; };
const B = (o) => figDoc({ w: 300, items: bend(o) });
const lines = (y, x0 = -2.6, x1 = 6.4) => [{ seg: [[x0, y], [x1, y]], color: "ink" }, { seg: [[x0, 0], [x1, 0]], color: "ink" }, { text: "ℓ", at: [x1 + 0.35, y], bold: true }, { text: "m", at: [x1 + 0.35, 0], bold: true }];

export const TOPIC = "5.9 Angles and Parallel Lines";
export const Q = [
  num(`ℓ ∥ m. A path leaves ℓ at 25°, bends once between the lines, and meets m at 48° (both angles open toward the bend). Find the bend angle.`, 73, "Draw a parallel line through the bend: two Z shapes give 25 + 48.", B({ a: 25, c: 48, labels: ["25°", "?", "48°"] })),
  num(`ℓ ∥ m. A path makes (2x + 5)° with ℓ and (3x − 10)° with m (both opening toward the bend), and the bend angle is 120°. Find x.`, 25, "Bend = sum: 5x − 5 = 120 → x = 25 (angles 55° and 65°)."),
  num(`ℓ ∥ m. A path bends once between the lines with a bend angle of 132°. It leaves ℓ at 57°. At what angle does it meet m?`, 75, "Bend = sum of the two angles: 132 − 57.", B({ a: 57, c: 75, labels: ["57°", "132°", "?"] })),
  num(`ℓ ∥ m. Two transversals meet at P on ℓ and cross m at Q and R. Along ℓ at P, from left to right, the angles are (2x + 4)°, ∠QPR = (3x − 6)° and (x + 20)°. Find ∠PRQ.`, 47, "6x + 18 = 180 → x = 27; the right-hand angle is 47°, and ∠PRQ equals it (alternate).",
    (() => { const Qp = [0, 0], Rp = [4, 0], P = apex(0, 4, 58, 47); return figDoc({ w: 300, items: [...lines(P[1], -2, 6), ...polygon([Qp, Rp, P], { names: ["Q", "R", "P"], fill: "green", color: "green" })] }); })()),
  num(`Trapezoid ABCD has AB ∥ DC, ∠A = (5x − 3)° and ∠D = (3x + 15)°. Find the larger of these two angles.`, 102, "Co-interior: 8x + 12 = 180 → x = 21: 102° and 78°.", figDoc({ w: 260, items: polygon([[0, 0], [6, 0], [4.4, 2.6], [1.2, 2.6]], { names: ["D", "C", "B", "A"], fill: "amber", color: "amber" }) })),
  num(`Two parallel mirrors face each other. A light ray hits the lower mirror at 28° to its surface and reflects at 28°. Find the angle between the arriving ray and the leaving ray at that mirror.`, 124, "Straight line along the mirror: 180 − 28 − 28.",
    figDoc({ w: 280, items: [{ seg: [[-3, 2], [3, 2]], color: "ink", width: 3 }, { seg: [[-3, 0], [3, 0]], color: "ink", width: 3 }, { poly: [[-2.4, 1.28], [0, 0], [2.4, 1.28]], open: true, color: "red" }, { arc: [[-3, 0], [0, 0], [-2.4, 1.28]], label: "28°", color: "blue", r: 0.6, lr: 0.35 }, { arc: [[2.4, 1.28], [0, 0], [3, 0]], label: "28°", color: "blue", r: 0.6, lr: 0.35 }, { arc: [[-2.4, 1.28], [0, 0], [2.4, 1.28]], label: "?", color: "violet", r: 0.45, lr: 0.3 }] })),
  num(`ℓ ∥ m. △ABC has A and B on m and C on ℓ, with AC = BC. CB makes 52° with ℓ on the right of C. Find ∠ACB.`, 76, "∠ABC = 52° (alternate) = ∠BAC (isosceles); 180 − 104 = 76."),
  num(`In parallelogram ABCD, ∠A = (6x − 12)° and the opposite angle ∠C = (4x + 18)°. Find ∠B.`, 102, "Opposite angles are equal (co-interior twice): x = 15, ∠A = 78°, so ∠B = 180 − 78."),
  num(`Two parallel lines are cut by a transversal. Two unequal angles of the figure are in the ratio 2 : 7. Find the larger.`, 140, "Unequal angles are supplementary: 9 parts = 180°, 1 part = 20°."),
  num(`Alternate angles formed by parallel lines measure (4x − 7)° and (2x + 23)°. Find the co-interior angle next to either of them.`, 127, "2x = 30 → x = 15 → 53°; co-interior angle 180 − 53."),
  mc(`A path between two parallel lines bends once. Which argument proves the bend angle equals the sum of the two angles the path makes with the lines?`, "Draw a line through the bend parallel to both lines, then use two pairs of alternate angles", ["Measure the angles with a protractor and add", "Use the fact that co-interior angles are equal", "Use vertically opposite angles at the bend"], "The construction line turns the bend into two Z shapes."),
  tf(`Lines a and b are each parallel to line c. A transversal crosses all three. Then it makes equal corresponding angles with a, b and c.`, true, "a ∥ c and b ∥ c give equal corresponding angles with c, so all three are equal (and a ∥ b)."),
  num(`A Z-shaped ramp joins two horizontal platforms. The ramp makes (x + 18)° with the top platform and (4x − 27)° with the bottom platform, both inside the Z. Find the angle.`, 33, "Alternate angles: x + 18 = 4x − 27 → x = 15 → 33°."),
  num(`Two pairs of parallel lines cross to form a parallelogram. One angle of the parallelogram is 63°. Find the sum of its two obtuse angles.`, 234, "Each obtuse angle is 180 − 63 = 117°; 2 × 117."),
  num(`A line through vertex C of △ABC is parallel to AB. It makes 38° with CA and 71° with CB. Find ∠ABC.`, 71, "Alternate angles: ∠ABC equals the 71° angle between CB and the parallel line."),
  ms(`ℓ ∥ m and one of the eight angles is 35°. Which values can the other angles take? Select all.`, ["35°", "145°", "55°", "180°"], [0, 1], "Every angle is 35° or 180° − 35° = 145°."),
  num(`Two lines cross. One angle is (3x + 15)° and the angle vertically opposite it is (5x − 25)°. Find a neighbouring angle.`, 105, "3x + 15 = 5x − 25 → x = 20 → 75°; neighbour 180 − 75."),
  num(`ℓ ∥ m and a transversal crosses them. The two co-interior angles on one side are bisected, and the bisectors meet between the lines at P. Find the angle at P between the bisectors.`, 90, "Half of each co-interior angle adds to 180 ÷ 2 = 90°, so the triangle's third angle is 180 − 90 = 90°."),
  num(`ℓ ∥ m. A path makes x° with ℓ and 2x° with m (both opening toward its single bend), and the bend angle is 105°. Find the angle at m.`, 70, "3x = 105 → x = 35; the angle at m is 70°."),
  num(`Two parallel lines are cut by a transversal. The acute angle is 4/5 of the obtuse angle. Find the acute angle.`, 80, "a + b = 180 and a = 0.8b → 1.8b = 180 → b = 100, a = 80."),
];
