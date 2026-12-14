// MPM2D chapter 7 — Hard level for every lesson (2 worked challenges + 3 checked hard questions).
// Every sine/cosine-law step comes from routine.mjs: unknown first, substitute, move the left denominator
// to the right numerator, calculate. Acute triangles only.
import { hard, q, num, fig, atri, polygon } from "./lib.mjs";
import { routine, sinD, cosD, fx, hintSideSine, hintAngleSine, hintSideCos, hintAngleCos } from "./routine.mjs";

const S = String.raw;
const RT = routine("html");
const em = (t) => `<em>${t}</em>`;
const acuteCheck = (...angs) => { if (angs.some((a) => !(a > 0 && a < 90))) throw new Error("not acute: " + angs.join(", ")); };

// ---------- 7.1 ----------
const a1C = RT.third({ X: "C", a1: 57, a2: 69 });
const a1a = RT.sideSine({ x: "a", X: "A", ax: 57, k: "c", K: "C", ak: 54, vk: 18 });
const a1b = RT.sideSine({ x: "b", X: "B", ax: 69, k: "c", K: "C", ak: 54, vk: 18 });
const a1h = a1b.v * sinD(57);
const a2S = RT.third({ X: "S", a1: 49, a2: 76 });
const a2 = RT.sideSine({ x: "PS", X: "Q", ax: 76, k: "PQ", K: "S", ak: 55, vk: 9 });
const a2d = a2.v * sinD(49);
const q11C = RT.angleSine({ X: "C", x: "c", vx: 12, K: "B", k: "b", ak: 64, vk: 14 });
const q11A = RT.third({ X: "A", a1: 64, a2: q11C.v, dp: 1 });
const q11 = RT.sideSine({ x: "a", X: "A", ax: q11A.v, k: "b", K: "B", ak: 64, vk: 14, dp: 1 });
const q13C = RT.third({ X: "C", a1: 62, a2: 71 });
const q13a = RT.sideSine({ x: "a", X: "A", ax: 62, k: "c", K: "C", ak: 47, vk: 10 });
const q13b = RT.sideSine({ x: "b", X: "B", ax: 71, k: "c", K: "C", ak: 47, vk: 10 });
acuteCheck(q11C.v, q11A.v);

// ---------- 7.2 ----------
const b1C = RT.angleCos({ X: "C", x: "c", vx: 15, s1: "a", v1: 11, s2: "b", v2: 13 });
const b1A = RT.angleCos({ X: "A", x: "a", vx: 11, s1: "b", v1: 13, s2: "c", v2: 15 });
const b1B = RT.third({ X: "B", a1: b1C.v, a2: b1A.v, dp: 1 });
const b2a = RT.sideCos({ x: "a", X: "A", ax: 57, s1: "b", v1: 14, s2: "c", v2: 18 });
const b2B = RT.angleCos({ X: "B", x: "b", vx: 14, s1: "a", v1: b2a.v, s2: "c", v2: 18 });
const b2C = RT.third({ X: "C", a1: 57, a2: b2B.v, dp: 1 });
acuteCheck(b2B.v, b2C.v);
const q21 = RT.sideCos({ x: "a", X: "A", ax: 48, s1: "b", v1: 13, s2: "c", v2: 16 });
const q22 = RT.angleCos({ X: "C", x: "c", vx: 14, s1: "a", v1: 9, s2: "b", v2: 12 });
const q23 = RT.sideCos({ x: "c", X: "C", ax: 60, s1: "a", v1: 8, s2: "b", v2: 5 });

// ---------- 7.3 ----------
const c1a = RT.sideCos({ x: "a", X: "A", ax: 62, s1: "b", v1: 11, s2: "c", v2: 15 });
const c1B = RT.angleSine({ X: "B", x: "b", vx: 11, K: "A", k: "a", ak: 62, vk: c1a.v });
const c1C = RT.third({ X: "C", a1: 62, a2: c1B.v, dp: 1 });
acuteCheck(c1B.v, c1C.v);
const c2BD = RT.sideCos({ x: "BD", X: "A", ax: 70, s1: "AB", v1: 9, s2: "AD", v2: 12 });
const c2D = RT.third({ X: "BDC", a1: 58, a2: 64 });
const c2CD = RT.sideSine({ x: "CD", X: "CBD", ax: 64, k: "BD", K: "C", ak: 58, vk: c2BD.v });
const q31 = RT.angleSine({ X: "B", x: "b", vx: 15, K: "A", k: "a", ak: 48, vk: 13 });
const q32 = RT.angleCos({ X: "A", x: "a", vx: 10, s1: "b", v1: 13, s2: "c", v2: 15 });
const q33a = RT.sideCos({ x: "a", X: "A", ax: 65, s1: "b", v1: 8, s2: "c", v2: 10 });
const q33B = RT.angleSine({ X: "B", x: "b", vx: 8, K: "A", k: "a", ak: 65, vk: q33a.v });
acuteCheck(q31.v, 180 - 48 - q31.v, q33B.v, 180 - 65 - q33B.v);

// ---------- 7.4 ----------
const d1 = RT.sideCos({ x: "AB", X: "C", ax: 63, s1: "CA", v1: 650, s2: "CB", v2: 820, dp: 1 });
const d1A = RT.angleSine({ X: "A", x: "CB", vx: 820, K: "C", k: "AB", ak: 63, vk: d1.v });
acuteCheck(d1A.v, 180 - 63 - d1A.v);
const d2C = RT.angleCos({ X: "C", x: "c", vx: 25, s1: "a", v1: 18, s2: "b", v2: 22 });
const d2h = 18 * sinD(d2C.v), d2area = 0.5 * 22 * d2h;
const q41 = RT.sideCos({ x: "d", X: "A", ax: 45, s1: "b", v1: 320, s2: "c", v2: 410, dp: 1 });
const q42C = RT.third({ X: "C", a1: 72, a2: 66 });
const q42 = RT.sideSine({ x: "AC", X: "B", ax: 66, k: "AB", K: "C", ak: 42, vk: 500, dp: 1 });
const q42w = q42.v * sinD(72);
const q43 = RT.angleCos({ X: "C", x: "c", vx: 40, s1: "a", v1: 30, s2: "b", v2: 34 });
{ const B = Math.acos((q41.v ** 2 + 410 ** 2 - 320 ** 2) / (2 * q41.v * 410)) * 180 / Math.PI; acuteCheck(B, 180 - 45 - B); }

// ---------- 7.5 ----------
const e1A = RT.angleSine({ X: "A", x: "a", vx: 17, K: "B", k: "b", ak: 71, vk: 20 });
const e1C = RT.third({ X: "C", a1: 71, a2: e1A.v, dp: 1 });
const e1c = RT.sideSine({ x: "c", X: "C", ax: e1C.v, k: "b", K: "B", ak: 71, vk: 20 });
acuteCheck(e1A.v, e1C.v);
const e2B = RT.angleCos({ X: "B", x: "b", vx: 35, s1: "a", v1: 31, s2: "c", v2: 28 });
const e2C = RT.angleSine({ X: "C", x: "c", vx: 28, K: "B", k: "b", ak: e2B.v, vk: 35 });
const e2A = RT.third({ X: "A", a1: e2B.v, a2: e2C.v, dp: 1 });
acuteCheck(e2B.v, e2C.v, e2A.v);
const q51C = RT.third({ X: "C", a1: 54, a2: 77 });
const q51 = RT.sideSine({ x: "c", X: "C", ax: 49, k: "a", K: "A", ak: 54, vk: 21 });
const q52 = RT.sideCos({ x: "b", X: "B", ax: 52, s1: "a", v1: 17, s2: "c", v2: 21 });
const q53 = RT.angleCos({ X: "C", x: "c", vx: 19, s1: "a", v1: 14, s2: "b", v2: 17 });

const H = {
  "7.1": [[
    ["Solve the triangle, then its height", S`In acute \(\triangle ABC\), \(\angle A=57^\circ\), \(\angle B=69^\circ\) and \(c=18\). Find \(a\), \(b\), and the height of the triangle from \(C\) to side \(AB\).`,
      [...a1C.steps, em(S`Find \(a\).`), ...a1a.steps, em(S`Find \(b\).`), ...a1b.steps,
        em("Height."), S`The altitude from \(C\) makes a right triangle with hypotenuse \(b\) and angle \(A\): \(h=b\sin A=${a1b.v}\sin57^\circ\approx${fx(a1h, 2)}\).`],
      S`\(a\approx${fx(a1a.v, 1)}\), \(b\approx${fx(a1b.v, 1)}\), height \(\approx${fx(a1h, 1)}\)`,
      fig({ w: 330, items: [...atri(57, 69, 18, { c: "c = 18", a: "a = ?", b: "b = ?", A: "57°", B: "69°" }), { seg: [[a1b.v * cosD(57), 0], [a1b.v * cosD(57), a1h]], color: "red", dash: true }, { text: "h", at: [a1b.v * cosD(57) + 0.8, a1h / 2], color: "red", bold: true }] })],
    ["A ship and the coastline", S`Two coast-guard stations \(P\) and \(Q\) are \(9\) km apart on a straight coastline. A ship \(S\) is seen at \(\angle SPQ=49^\circ\) and \(\angle SQP=76^\circ\). How far is the ship from \(P\), and how far is it from the coastline?`,
      [...a2S.steps, S`\(PS\) is opposite \(\angle Q\); \(PQ=9\) is opposite \(\angle S\).`, ...a2.steps,
        em("Distance to the coast."), S`The perpendicular from \(S\) to the coast makes a right triangle with hypotenuse \(PS\): \(d=PS\sin49^\circ=${a2.v}\sin49^\circ\approx${fx(a2d, 2)}\).`],
      S`\(PS\approx${fx(a2.v, 2)}\) km; about \(${fx(a2d, 2)}\) km from the coast`,
      fig({ w: 340, items: atri(49, 76, 9, { c: "9 km", b: "PS = ?", A: "49°", B: "76°", names: ["P", "Q", "S"], fill: "green", color: "green" }) })],
  ], [
    q("angle, then side", S`In acute \(\triangle ABC\), \(\angle B=64^\circ\), \(b=14\) and \(c=12\). Find \(\angle C\), then \(\angle A\), then \(a\) to one decimal place. Enter \(a\).`, num(q11.v, 0.1),
      hintAngleSine("C", "c", "B", "b") + " Then find ∠A and use a/sin A = b/sin B.", [...q11C.steps, ...q11A.steps, ...q11.steps], S`\(a\approx${q11.v}\)`),
    q("common ratio", S`In a triangle, the common ratio is \(\dfrac{a}{\sin A}=20\). If \(\angle B=58^\circ\), find \(b\) to two decimal places.`, num(+fx(20 * sinD(58), 2), 0.01),
      "Start with b/sin B = 20, then move sin B to the right numerator.", [S`\(\dfrac{b}{\sin B}=20\).`, S`\(\dfrac{b}{\sin58^\circ}=20\).`, S`Move \(\sin58^\circ\) to the right numerator: \(b=20\sin58^\circ\).`, S`Calculate: \(b\approx${fx(20 * sinD(58), 2)}\).`], S`\(${fx(20 * sinD(58), 2)}\)`),
    q("perimeter", S`In acute \(\triangle ABC\), \(\angle A=62^\circ\), \(\angle B=71^\circ\) and \(c=10\). Find the perimeter to one decimal place.`, num(+fx(10 + q13a.v + q13b.v, 1), 0.1),
      "Third angle first; then find a and b with the routine.", [...q13C.steps, ...q13a.steps, ...q13b.steps, S`Perimeter \(=10+${q13a.v}+${q13b.v}\approx${fx(10 + q13a.v + q13b.v, 1)}\).`], S`\(${fx(10 + q13a.v + q13b.v, 1)}\)`),
  ]],

  "7.2": [[
    ["Solve a triangle from three sides", S`An acute triangle has sides \(a=11\), \(b=13\) and \(c=15\). Find all three angles.`,
      [em(S`Largest angle first (opposite \(c=15\)).`), ...b1C.steps, em(S`Find \(\angle A\).`), ...b1A.steps, ...b1B.steps,
        S`Check: the largest angle \(\angle C\) is opposite the longest side ✓.`],
      S`\(\angle A\approx${b1A.v}^\circ\), \(\angle B\approx${b1B.v}^\circ\), \(\angle C\approx${b1C.v}^\circ\)`,
      fig({ w: 320, items: atri(b1A.v, b1B.v, 15, { c: "15", a: "11", b: "13", A: "?", B: "?", C: "?" }) })],
    ["Two sides and the angle between", S`Two ships leave port \(A\) on courses \(57^\circ\) apart. Ship \(B\) sails \(14\) km and ship \(C\) sails \(18\) km. How far apart are the ships, and what are the angles at the two ships?`,
      [em(S`Distance \(a=BC\) (opposite the \(57^\circ\) angle).`), ...b2a.steps, em(S`Angle at \(B\) (opposite \(b=14\)).`), ...b2B.steps, ...b2C.steps],
      S`\(BC\approx${fx(b2a.v, 1)}\) km; \(\angle B\approx${b2B.v}^\circ\), \(\angle C\approx${b2C.v}^\circ\)`,
      fig({ w: 320, items: atri(57, b2C.v, 14, { c: "14 km", b: "18 km", a: "a = ?", A: "57°", names: ["A (port)", "B", "C"], fill: "green", color: "green" }) })],
  ], [
    q("SAS", S`In acute \(\triangle ABC\), \(b=13\), \(c=16\) and \(\angle A=48^\circ\). Find \(a\) to one decimal place.`, num(+fx(q21.v, 1), 0.06),
      hintSideCos("a", "A", "b", "c"), q21.steps, S`\(${fx(q21.v, 1)}\)`),
    q("SSS", S`A triangle has sides \(9\), \(12\) and \(14\). Find its largest angle to one decimal place.`, num(q22.v, 0.06),
      "The largest angle is opposite 14. " + hintAngleCos("C", "c", "a", "b"), q22.steps, S`\(${q22.v}^\circ\)`),
    q("exact side", S`In \(\triangle ABC\), \(a=8\), \(b=5\) and \(\angle C=60^\circ\). Find \(c\) exactly.`, num(7, 0.001),
      hintSideCos("c", "C", "a", "b") + " Use cos 60° = 0.5.", [...q23.steps.slice(0, 2), S`Simplify: \(c^2=89-80(0.5)=49\).`, S`Square root: \(c=\sqrt{49}=7\).`], S`\(7\)`),
  ]],

  "7.3": [[
    ["SAS: cosine law, then sine law", S`In acute \(\triangle ABC\), \(b=11\), \(c=15\) and \(\angle A=62^\circ\). Solve the triangle.`,
      [S`Two sides and the included angle — no side–angle pair: start with the cosine law.`, ...c1a.steps,
        S`Now \(a\) and \(\angle A\) are a pair: the sine law finds \(\angle B\) (the smaller of the two unknown angles, opposite the shorter side).`, ...c1B.steps, ...c1C.steps],
      S`\(a\approx${c1a.v}\), \(\angle B\approx${c1B.v}^\circ\), \(\angle C\approx${c1C.v}^\circ\)`,
      fig({ w: 320, items: atri(62, c1B.v, 15, { c: "15", b: "11", a: "a = ?", A: "62°", B: "?", C: "?" }) })],
    ["A quadrilateral in two steps", S`In quadrilateral \(ABCD\), \(AB=9\), \(AD=12\) and \(\angle A=70^\circ\). Diagonal \(BD\) makes \(\angle CBD=64^\circ\), and \(\angle C=58^\circ\). Find \(CD\).`,
      [em(S`Triangle \(ABD\): SAS → cosine law for \(BD\).`), ...c2BD.steps,
        em(S`Triangle \(BCD\): now \(BD\) is opposite the known \(\angle C\) — a pair, so the sine law.`), S`\(CD\) is opposite \(\angle CBD=64^\circ\).`, ...c2CD.steps],
      S`\(BD\approx${c2BD.v}\), \(CD\approx${fx(c2CD.v, 1)}\)`,
      (() => { const B = [9, 0], Dp = [12 * cosD(70), 12 * sinD(70)], bd = c2BD.v, ang = Math.atan2(Dp[1] - B[1], Dp[0] - B[0]), bc = (bd * sinD(58)) ? (bd * sinD(180 - 58 - 64)) / sinD(58) : 0, t = ang - 64 * Math.PI / 180, C = [B[0] + bc * Math.cos(t), B[1] + bc * Math.sin(t)];
        return fig({ w: 320, items: [...polygon([[0, 0], B, C, Dp], { names: ["A", "B", "C", "D"], sides: ["9", "", "", "12"], angles: [[0, "70°"], [2, "58°"]], fill: "blue" }), { seg: [B, Dp], color: "red", dash: true }, { text: "CD = ?", at: [(C[0] + Dp[0]) / 2 + 1.6, (C[1] + Dp[1]) / 2 + 0.5], color: "red", bold: true }] }); })()],
  ], [
    q("SSA", S`In acute \(\triangle ABC\), \(\angle A=48^\circ\), \(a=13\) and \(b=15\). Find \(\angle B\) to one decimal place.`, num(q31.v, 0.06),
      "a and A are a pair: sine law. " + hintAngleSine("B", "b", "A", "a"), q31.steps, S`\(${q31.v}^\circ\)`),
    q("SSS", S`A triangle has sides \(10\), \(13\) and \(15\). Find its smallest angle to one decimal place.`, num(q32.v, 0.06),
      "SSS: cosine law; the smallest angle is opposite 10.", q32.steps, S`\(${q32.v}^\circ\)`),
    q("SAS then SSA", S`In acute \(\triangle ABC\), \(b=8\), \(c=10\) and \(\angle A=65^\circ\). Find \(\angle B\) to one decimal place.`, num(q33B.v, 0.1),
      "Cosine law for a first, then the sine law for B.", [...q33a.steps, ...q33B.steps], S`\(${q33B.v}^\circ\)`),
  ]],

  "7.4": [[
    ["Drilling a tunnel", S`A tunnel will run straight through a hill from \(A\) to \(B\). From a point \(C\), a surveyor measures \(CA=650\) m, \(CB=820\) m and \(\angle ACB=63^\circ\). How long is the tunnel, and at what angle to \(AC\) must the crew at \(A\) drill?`,
      [em(S`Tunnel length (SAS → cosine law).`), ...d1.steps, em(S`Drilling angle \(\angle A\) (now \(AB\) and \(\angle C\) are a pair → sine law).`), ...d1A.steps],
      S`\(AB\approx${fx(d1.v, 0)}\) m; drill at about \(${d1A.v}^\circ\) to \(AC\)`,
      fig({ w: 330, items: atri(d1A.v, 180 - 63 - d1A.v, d1.v, { c: "AB = ?", b: "650 m", a: "820 m", C: "63°", A: "?", fill: "amber", color: "amber" }) })],
    ["A garden plot", S`A triangular garden has sides \(18\) m, \(22\) m and \(25\) m. Find its largest angle and its area.`,
      [em(S`Largest angle, opposite \(25\).`), ...d2C.steps,
        em("Area."), S`Height onto the \(22\) m side: \(h=18\sin C\approx18\sin${d2C.v}^\circ\approx${fx(d2h, 2)}\).`, S`Area \(=\tfrac12(22)(${fx(d2h, 2)})\approx${fx(d2area, 1)}\) m².`],
      S`\(\approx${d2C.v}^\circ\); area \(\approx${fx(d2area, 0)}\) m²`,
      fig({ w: 320, items: atri(Math.acos((22 * 22 + 25 * 25 - 18 * 18) / (2 * 22 * 25)) * 180 / Math.PI, Math.acos((18 * 18 + 25 * 25 - 22 * 22) / (2 * 18 * 25)) * 180 / Math.PI, 25, { c: "25 m", a: "18 m", b: "22 m", C: "?", fill: "green", color: "green" }) })],
  ], [
    q("planes", S`Two planes leave an airport on courses \(45^\circ\) apart. After an hour one has flown \(320\) km and the other \(410\) km. How far apart are they, to the nearest kilometre?`, num(+fx(q41.v, 0), 1),
      hintSideCos("d", "A", "b", "c"), q41.steps, S`\(${fx(q41.v, 0)}\) km`),
    q("lake width", S`Points \(A\) and \(B\) are \(500\) m apart on a straight shore. A buoy \(C\) makes \(\angle CAB=72^\circ\) and \(\angle CBA=66^\circ\). How far is the buoy from the shore, to the nearest metre?`, num(+fx(q42w, 0), 1),
      "Find AC with the sine law, then the height = AC sin 72°.", [...q42C.steps, ...q42.steps, S`Height: \(d=AC\sin72^\circ\approx${fx(q42w, 1)}\).`], S`\(${fx(q42w, 0)}\) m`),
    q("plot", S`A triangular plot has sides \(30\) m, \(34\) m and \(40\) m. Find its largest angle to one decimal place.`, num(q43.v, 0.06),
      "Opposite the 40 m side. " + hintAngleCos("C", "c", "a", "b"), q43.steps, S`\(${q43.v}^\circ\)`),
  ]],

  "7.5": [[
    ["Solve from SSA", S`In acute \(\triangle ABC\), \(a=17\), \(b=20\) and \(\angle B=71^\circ\). Solve the triangle.`,
      [S`\(b\) and \(\angle B\) are a pair: sine law.`, em(S`Find \(\angle A\).`), ...e1A.steps, ...e1C.steps, em(S`Find \(c\).`), ...e1c.steps],
      S`\(\angle A\approx${e1A.v}^\circ\), \(\angle C\approx${e1C.v}^\circ\), \(c\approx${fx(e1c.v, 1)}\)`,
      fig({ w: 320, items: atri(e1A.v, 71, e1c.v, { a: "a = 17", b: "b = 20", c: "c = ?", B: "71°", A: "?" }) })],
    ["Three towns", S`Towns \(A\), \(B\) and \(C\) are joined by straight roads: \(AB=28\) km, \(BC=31\) km and \(CA=35\) km. Find the three angles between the roads.`,
      [S`SSS: start with the cosine law, largest angle first (\(\angle B\), opposite \(CA=35\)).`, ...e2B.steps,
        S`Now \(b=35\) and \(\angle B\) are a pair: the sine law for \(\angle C\) (opposite \(c=28\)).`, ...e2C.steps, ...e2A.steps],
      S`\(\angle A\approx${e2A.v}^\circ\), \(\angle B\approx${e2B.v}^\circ\), \(\angle C\approx${e2C.v}^\circ\)`,
      fig({ w: 320, items: atri(e2A.v, e2B.v, 28, { c: "28 km", a: "31 km", b: "35 km", A: "?", B: "?", C: "?", fill: "amber", color: "amber" }) })],
  ], [
    q("AAS", S`In acute \(\triangle ABC\), \(\angle A=54^\circ\), \(\angle B=77^\circ\) and \(a=21\). Find \(c\) to one decimal place.`, num(+fx(q51.v, 1), 0.06),
      "Find ∠C first. " + hintSideSine("c", "C", "a", "A"), [...q51C.steps, ...q51.steps], S`\(${fx(q51.v, 1)}\)`),
    q("SAS", S`In acute \(\triangle ABC\), \(a=17\), \(c=21\) and \(\angle B=52^\circ\). Find \(b\) to one decimal place.`, num(+fx(q52.v, 1), 0.06),
      hintSideCos("b", "B", "a", "c"), q52.steps, S`\(${fx(q52.v, 1)}\)`),
    q("SSS", S`A triangle has sides \(14\), \(17\) and \(19\). Find its largest angle to one decimal place.`, num(q53.v, 0.06),
      hintAngleCos("C", "c", "a", "b"), q53.steps, S`\(${q53.v}^\circ\)`),
  ]],
};

export const hardFor = (code) => hard(...H[code]);
