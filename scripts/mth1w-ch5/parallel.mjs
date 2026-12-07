// 5.9 Angles and Parallel Lines — figure items for figs5 scenes (lesson fig(), bank figDoc(), worksheet figT()).
// pl() draws two lines (bottom y = 0, top y = d) cut by a transversal at `theta` degrees, with angle marks.
//   corners at each crossing: ur (between the line going right and the transversal going up), ul, ll, lr
//   ang: [[where, corner, label, color?]]  where = "b" (bottom crossing) | "t" (top crossing)
//   shape: [[where, corner], [where, corner]] -> thick yellow "letter" (Z, F, C, X) under the two angles
//   tilt: turn the top line by this many degrees (non-parallel lines; parallel arrow marks are then omitted)
//   names: [bottom, top, transversal] line names, written at the right-hand ends
const R = (d) => (d * Math.PI) / 180;
const pt = (q, deg, r) => [q[0] + r * Math.cos(R(deg)), q[1] + r * Math.sin(R(deg))];

export function crossings(theta = 60, d = 2.4) {
  return { Q1: [0, 0], Q2: [d / Math.tan(R(theta)), d] };
}

export function pl({ theta = 60, d = 2.4, L = 3.4, ext = 1.5, tilt = 0, ang = [], shape = null, names = [], marks = true, r = 0.42, lr = 0.3, pts = [] } = {}) {
  const { Q1, Q2 } = crossings(theta, d);
  const dirs = (top) => ({ E: top ? tilt : 0, W: (top ? tilt : 0) + 180, U: theta, D: theta + 180 });
  const corner = (top, c) => { const g = dirs(top); return { ur: [g.E, g.U], ul: [g.U, g.W], ll: [g.W, g.D], lr: [g.D, g.E + 360] }[c]; };
  const items = [];
  if (shape) {
    for (const [w, c] of shape) {
      const top = w === "t", q = top ? Q2 : Q1, other = top ? Q1 : Q2;
      for (const deg of corner(top, c)) {
        const dd = ((deg % 360) + 360) % 360;
        const toward = (!top && Math.abs(dd - theta) < 1e-9) || (top && Math.abs(dd - ((theta + 180) % 360)) < 1e-9);
        items.push({ seg: [q, toward ? other : pt(q, deg, 1.7)], color: "#fcd34d", width: 9 });
      }
    }
  }
  const cx = (Q1[0] + Q2[0]) / 2;
  items.push({ seg: [[cx - L, 0], [cx + L, 0]], color: "ink" });
  const tl = [pt(Q2, 180 + tilt, Q2[0] - (cx - L)), pt(Q2, tilt, cx + L - Q2[0])];
  items.push({ seg: tl, color: "ink" });
  items.push({ seg: [pt(Q1, theta + 180, ext), pt(Q2, theta, ext)], color: "violet" });
  if (marks && !tilt) for (const y of [0, d]) { const x = cx - L + 0.75; items.push({ seg: [[x - 0.16, y + 0.13], [x + 0.04, y]], color: "ink", width: 1.8 }, { seg: [[x - 0.16, y - 0.13], [x + 0.04, y]], color: "ink", width: 1.8 }); }
  for (const [w, c, label, color] of ang) {
    const top = w === "t", q = top ? Q2 : Q1, [g1, g2] = corner(top, c);
    items.push({ arc: [pt(q, g1, 1), q, pt(q, g2, 1)], label, color: color ?? "red", r, lr });
  }
  const [nb, nt, ntr] = names;
  if (nb) items.push({ text: nb, at: [cx + L + 0.3, 0], bold: true, color: "ink", anchor: "start" });
  if (nt) items.push({ text: nt, at: [tl[1][0] + 0.3, tl[1][1]], bold: true, color: "ink", anchor: "start" });
  if (ntr) items.push({ text: ntr, at: pt(Q2, theta, ext + 0.3), bold: true, color: "violet" });
  for (const [name, w, deg, rr] of pts) { const q = w === "t" ? Q2 : Q1; items.push({ dot: q, r: 3 }, { text: name, at: pt(q, deg, rr ?? 0.35), bold: true, size: 12.5 }); }
  return items;
}

/** two lines crossing at the origin (vertically opposite angles). ang: [[corner index 0..3, label, color?]] */
export function cross({ theta = 50, L = 2.6, ang = [], r = 0.5 } = {}) {
  const O = [0, 0], dirs = [0, theta, 180, 180 + theta, 360];
  const items = [{ seg: [pt(O, 180, L), pt(O, 0, L)], color: "ink" }, { seg: [pt(O, theta + 180, L), pt(O, theta, L)], color: "violet" }];
  for (const [i, label, color] of ang) items.push({ arc: [pt(O, dirs[i], 1), O, pt(O, dirs[i + 1], 1)], label, color: color ?? "red", r, lr: 0.32 });
  return items;
}

/** a "bend" between two parallel lines: top line y = d, bottom line y = 0, the path goes from A on the top line to the bend B to C on the bottom line. */
//   drawn to scale: the path leaves the top line at `a` degrees, bends at height yB, and meets the bottom line at `c` degrees.
export function bend({ d = 3, a = 34, c = 51, yB = 1.3, ax = 0, L = null, labels = ["", "", ""], helper = false } = {}) {
  const A = [ax, d], B = [ax + (d - yB) / Math.tan(R(a)), yB], C = [B[0] - yB / Math.tan(R(c)), 0];
  L = L ?? [Math.min(A[0], C[0]) - 1.8, B[0] + 1.6];
  const items = [{ seg: [[L[0], d], [L[1], d]], color: "ink" }, { seg: [[L[0], 0], [L[1], 0]], color: "ink" }];
  for (const y of [0, d]) { const x = L[0] + 0.7; items.push({ seg: [[x - 0.16, y + 0.13], [x + 0.04, y]], color: "ink", width: 1.8 }, { seg: [[x - 0.16, y - 0.13], [x + 0.04, y]], color: "ink", width: 1.8 }); }
  items.push({ poly: [A, B, C], open: true, color: "blue" });
  if (helper) items.push({ seg: [[L[0], B[1]], [L[1], B[1]]], color: "gray", dash: true });
  const [la, lb, lc] = labels;
  if (la) items.push({ arc: [[L[1], d], A, B], label: la, color: "red", r: 0.45, lr: 0.32 });
  if (lc) items.push({ arc: [B, C, [L[1], 0]], label: lc, color: "red", r: 0.45, lr: 0.32 });
  if (lb) items.push({ arc: [A, B, C], label: lb, color: "blue", r: 0.4, lr: 0.32 });
  return items;
}
