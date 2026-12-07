// 5.9 Angles and Parallel Lines — 20 easy + 20 medium questions
import { mc, ms, num, tf, fill } from "./kit.mjs";
import { figDoc, polygon } from "./fig.mjs";
import { pl, cross } from "../parallel.mjs";

const R = (d) => (d * Math.PI) / 180;
const apex = (ax, bx, a, b) => { const ta = Math.tan(R(a)), tb = Math.tan(R(b)); const x = (bx * tb + ax * ta) / (ta + tb); return [x, (x - ax) * ta]; };
const F = (opts, w = 300) => figDoc({ w, items: pl(opts) });
const EIGHT = (theta) => F({ theta, names: ["m", "ℓ", "t"], ang: [["t", "ur", "1", "blue"], ["t", "ul", "2", "red"], ["t", "ll", "3", "blue"], ["t", "lr", "4", "red"], ["b", "ur", "5", "blue"], ["b", "ul", "6", "red"], ["b", "ll", "7", "blue"], ["b", "lr", "8", "red"]] }, 320);
const PAIRS = ["corresponding angles", "alternate angles", "co-interior angles", "vertically opposite angles"];

export const E = [
  num(`Two straight lines cross. One angle is 41°. Find the angle vertically opposite to it (degrees).`, 41, "Vertically opposite angles are equal.", figDoc({ w: 240, items: cross({ theta: 41, ang: [[0, "41°", "red"], [2, "?", "blue"]] }) })),
  num(`Two straight lines cross. One angle is 152°. Find an angle next to it (degrees).`, 28, "Neighbouring angles lie on a straight line: 180 − 152."),
  num(`In the figure the two lines are parallel. Find x.`, 83, "Corresponding angles (F) are equal.", F({ theta: 83, ang: [["b", "ur", "83°"], ["t", "ur", "x", "blue"]] })),
  num(`The two lines are parallel. Find the alternate angle x.`, 57, "Alternate angles (Z) are equal.", F({ theta: 57, ang: [["b", "ur", "57°"], ["t", "ll", "x", "blue"]] })),
  num(`The lines are parallel. Find the co-interior angle x.`, 114, "Co-interior angles (C) add to 180°: 180 − 66.", F({ theta: 66, ang: [["b", "ur", "66°"], ["t", "lr", "x", "blue"]] })),
  mc(`Which pair of angles is always equal when a transversal crosses two parallel lines?`, "alternate angles", ["co-interior angles", "two angles on a straight line", "any two angles at the same crossing"], "Alternate (Z) angles are equal; co-interior angles add to 180°."),
  mc(`Which letter shape marks co-interior angles?`, "C", ["F", "Z", "X"], "Co-interior angles sit inside a C (or U)."),
  mc(`Which letter shape marks corresponding angles?`, "F", ["C", "Z", "X"], "Corresponding angles sit under the two arms of an F."),
  tf(`Co-interior angles between parallel lines are always equal.`, false, "They add to 180°. They are equal only when both are 90°."),
  tf(`Vertically opposite angles are equal even when the lines are not parallel to anything.`, true, "They come from two straight lines crossing: each is 180° minus the same neighbour."),
  fill(`A line that crosses two or more other lines is called a ________.`, ["transversal", "a transversal"], "That line is the transversal."),
  num(`Two angles sit side by side on a straight line. One is 117°. Find the other.`, 63, "180 − 117."),
  mc(`In the figure, ℓ ∥ m. What are ∠4 and ∠8?`, PAIRS[0], [PAIRS[1], PAIRS[2], PAIRS[3]], "Both are below their line and right of t: the same position at each crossing.", EIGHT(60)),
  mc(`In the figure, ℓ ∥ m. What are ∠3 and ∠6?`, PAIRS[2], [PAIRS[0], PAIRS[1], PAIRS[3]], "Both are between the lines on the left of t: co-interior, adding to 180°.", EIGHT(60)),
  mc(`In the figure, ℓ ∥ m. What are ∠5 and ∠7?`, PAIRS[3], [PAIRS[0], PAIRS[1], PAIRS[2]], "They are opposite each other at the same crossing.", EIGHT(60)),
  num(`A transversal crosses two parallel lines at 90°. How many of the eight angles are 90°?`, 8, "Every angle is 90° or 180° − 90° = 90°."),
  num(`Two parallel lines are cut by a transversal. Two co-interior angles are formed; one is 99°. Find the other.`, 81, "180 − 99."),
  tf(`A transversal makes alternate angles of 70° and 70° with two lines. The lines must be parallel.`, true, "Equal alternate angles prove the lines are parallel."),
  num(`Two straight lines cross. What is the sum of the four angles they form?`, 360, "Angles around a point add to 360°."),
  num(`Two parallel lines are cut by a transversal. One angle is 146°. Find the angle corresponding to it.`, 146, "Corresponding angles are equal."),
];

export const M = [
  num(`Corresponding angles formed by parallel lines measure (3x + 10)° and (5x − 30)°. Find x.`, 20, "3x + 10 = 5x − 30 → 40 = 2x → x = 20 (each angle is 70°)."),
  num(`Alternate angles formed by parallel lines measure (8x − 14)° and (5x + 31)°. Find the angle.`, 106, "8x − 14 = 5x + 31 → 3x = 45 → x = 15 → 8(15) − 14 = 106."),
  num(`Co-interior angles formed by parallel lines measure (4x + 8)° and (6x − 18)°. Find x.`, 19, "4x + 8 + 6x − 18 = 180 → 10x = 190 → x = 19 (angles 84° and 96°)."),
  num(`Two lines cross. Vertically opposite angles measure (5x + 12)° and (7x − 20)°. Find the angle.`, 92, "5x + 12 = 7x − 20 → x = 16 → 92."),
  num(`Two lines cross. Two neighbouring angles measure (2x)° and (x + 51)°. Find the larger angle.`, 94, "3x + 51 = 180 → x = 43: angles 86° and 94°."),
  num(`A road crosses two parallel streets. Find y.`, 109, "y and the 71° angle are co-interior (C): 180 − 71.", F({ theta: 71, shape: [["b", "ur"], ["t", "lr"]], ang: [["b", "ur", "71°"], ["t", "lr", "y", "blue"]] })),
  num(`ℓ ∥ m. Find x.`, 47, "The 133° angle and x are co-interior (both between the lines, left of t): 180 − 133.", F({ theta: 47, names: ["m", "ℓ"], ang: [["b", "ul", "133°"], ["t", "ll", "x", "blue"]] })),
  mc(`A transversal makes co-interior angles of 87° and 94° with two lines. Are the lines parallel?`, "No: they add to 181°, not 180°", ["Yes: the angles are close", "No: co-interior angles must be equal", "Yes: co-interior angles are never equal"], "Parallel only if co-interior angles add to exactly 180°."),
  ms(`Which measurements prove that ℓ ∥ m? Select all.`, ["corresponding angles 54° and 54°", "alternate angles 61° and 61°", "co-interior angles 70° and 110°", "co-interior angles 90° and 90°", "vertically opposite angles 45° and 45°"], [0, 1, 2, 3], "F or Z equal, or C adding to 180°, prove parallel. Vertically opposite angles are always equal, so they prove nothing."),
  num(`ℓ ∥ m. A and B are on m and C is on ℓ. ∠CAB = 49° and CB makes 62° with ℓ on the right of C. Find ∠ACB.`, 69, "∠ABC = 62° (alternate); 180 − 49 − 62 = 69.",
    (() => { const A = [-2, 0], B = [3, 0], C = apex(-2, 3, 49, 62); return figDoc({ w: 320, items: [{ seg: [[-3.4, C[1]], [4.4, C[1]]], color: "ink" }, { seg: [[-3.4, 0], [4.4, 0]], color: "ink" }, ...polygon([A, B, C], { names: ["A", "B", "C"], fill: "blue" }), { arc: [B, A, C], label: "49°", color: "red", r: 0.55, lr: 0.35 }, { arc: [B, C, [4.4, C[1]]], label: "62°", color: "red", r: 0.55, lr: 0.35 }, { text: "ℓ", at: [4.75, C[1]], bold: true }, { text: "m", at: [4.75, 0], bold: true }] }); })()),
  num(`Two parallel lines are cut by a transversal. One of the eight angles is 4 times another, and they are not equal. Find the smaller angle.`, 36, "Unequal angles are supplementary: x + 4x = 180 → x = 36."),
  num(`One angle of a parallelogram is 58°. Find a neighbouring angle.`, 122, "Opposite sides are parallel, so neighbouring angles are co-interior: 180 − 58."),
  num(`The painted lines of a parking lot are parallel. The curb crosses them, making a 62° angle with the first line. Find the obtuse angle the curb makes with the next line.`, 118, "Every angle is 62° or 180° − 62° = 118°."),
  tf(`If a transversal makes co-interior angles of 90° and 90° with two lines, the lines are parallel.`, true, "90 + 90 = 180, so the C rule holds."),
  num(`Alternate angles formed by parallel lines measure (x/2 + 20)° and (x − 15)°. Find x.`, 70, "x/2 + 20 = x − 15 → 35 = x/2 → x = 70 (each angle 55°)."),
  mc(`ℓ ∥ m. Which reason shows a = b?`, "alternate angles (Z)", ["corresponding angles (F)", "co-interior angles (C)", "vertically opposite angles (X)"], "a and b are between the lines on opposite sides of t.", F({ theta: 54, names: ["m", "ℓ"], shape: [["b", "ul"], ["t", "lr"]], ang: [["b", "ul", "a"], ["t", "lr", "b", "blue"]] })),
  num(`Two lines cross. One angle is 34° less than its neighbour. Find the smaller angle.`, 73, "x + (x + 34) = 180 → 2x = 146 → x = 73."),
  num(`ℓ ∥ m. Find x + y.`, 180, "x = 58° (corresponding to the 58° angle) and y = 122° (straight line), so x + y = 180.", F({ theta: 58, names: ["m", "ℓ"], ang: [["b", "ur", "58°"], ["t", "ur", "x", "blue"], ["t", "ul", "y", "violet"]] })),
  num(`A line through vertex C of △ABC is drawn parallel to AB. It makes 47° with CA and 68° with CB. Find ∠ACB.`, 65, "The three angles at C on the line add to 180°: 180 − 47 − 68."),
  fill(`Corresponding angles are equal only when the two lines are ________.`, ["parallel"], "The F rule needs parallel lines."),
];
